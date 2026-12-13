#!/usr/bin/env python3
"""Read-only audit of Google Workspace outreach threads.

Credentials are fetched at runtime from the authorized Feishu document, used only
in memory, and never printed or written to disk. IMAP mailboxes are selected
read-only and messages are fetched with BODY.PEEK to avoid changing Seen state.
"""

from __future__ import annotations

import argparse
import email
import imaplib
import json
import re
import subprocess
import sys
from collections import defaultdict
from datetime import datetime, timedelta, timezone
from email.header import decode_header, make_header
from email.message import Message
from email.utils import getaddresses, parsedate_to_datetime
from pathlib import Path


CREDENTIAL_DOC = "https://gnxoyz1f5j.feishu.cn/wiki/Z8CuwdSb6i5aYHk3AbmcxJKCnCg"
ACCOUNTS = {
    "info@seajoysourcing.com": r"## ✅ info@ 新App Password[^\n]*\n(?P<section>.*?)(?=\n## |\Z)",
    "greenery@seajoysourcing.com": r"## ✅ greenery@ App Password[^\n]*\n(?P<section>.*?)(?=\n## |\Z)",
    "artificialplants@seajoysourcing.com": r"## 更正: plants登录密码[^\n]*\n(?P<section>.*?)(?=\n## |\Z)",
}


def fetch_credential_markdown() -> str:
    proc = subprocess.run(
        [
            "lark-cli",
            "docs",
            "+fetch",
            "--doc",
            CREDENTIAL_DOC,
            "--format",
            "json",
            "--as",
            "user",
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    payload = json.loads(proc.stdout)
    return payload.get("data", {}).get("markdown") or payload.get("markdown") or ""


def extract_app_password(markdown: str, account: str, section_pattern: str) -> str:
    section_matches = list(re.finditer(section_pattern, markdown, flags=re.I | re.S))
    if not section_matches:
        raise ValueError(f"verified credential section not found for {account}")
    for section_match in reversed(section_matches):
        section = section_match.group("section")
        for line in section.splitlines():
            if "app password" not in line.lower():
                continue
            value = re.split(r"[:：]", line, maxsplit=1)[-1]
            value = value.replace("`", " ").replace("*", " ")
            candidates = re.findall(
                r"(?<![a-z0-9])(?:[a-z0-9]{4}(?:\s+[a-z0-9]{4}){3}|[a-z0-9]{16})(?![a-z0-9])",
                value,
                flags=re.I,
            )
            for candidate in candidates:
                password = re.sub(r"\s+", "", candidate)
                if len(password) == 16 and re.fullmatch(r"[a-z0-9]{16}", password, flags=re.I):
                    return password
    # Some final verified credentials are stored in a Lark table where column 3
    # is the App Password (column 2 is the normal login password).
    for row_match in re.finditer(r"<lark-tr>(.*?)</lark-tr>", markdown, flags=re.I | re.S):
        row = row_match.group(1)
        if account.lower() not in row.lower():
            continue
        cells = [
            re.sub(r"<[^>]+>", "", match.group(1)).strip()
            for match in re.finditer(r"<lark-td>(.*?)</lark-td>", row, flags=re.I | re.S)
        ]
        if len(cells) < 3:
            continue
        password = re.sub(r"\s+", "", cells[2].replace("`", "").replace("*", ""))
        if len(password) == 16 and re.fullmatch(r"[a-z0-9]{16}", password, flags=re.I):
            return password
    raise ValueError(f"App Password value not found for {account}")


def decode(value: str | None) -> str:
    if not value:
        return ""
    try:
        return str(make_header(decode_header(value)))
    except Exception:
        return value


def header_addresses(value: str | None) -> list[str]:
    return [addr.lower() for _, addr in getaddresses([value or ""]) if addr]


def parse_fetch(fetch_data) -> tuple[bytes, bytes]:
    meta = b""
    content = b""
    for item in fetch_data or []:
        if isinstance(item, tuple):
            meta += item[0] if isinstance(item[0], bytes) else b""
            content += item[1] if isinstance(item[1], bytes) else b""
        elif isinstance(item, bytes):
            meta += item
    return meta, content


def message_date(msg: Message) -> datetime | None:
    try:
        dt = parsedate_to_datetime(msg.get("Date"))
        if not dt:
            return None
        if dt.tzinfo is None:
            dt = dt.replace(tzinfo=timezone.utc)
        return dt.astimezone(timezone.utc)
    except Exception:
        return None


def safe_text(msg: Message, limit: int = 3000) -> str:
    parts: list[str] = []
    if msg.is_multipart():
        iterable = msg.walk()
    else:
        iterable = [msg]
    for part in iterable:
        if part.get_content_type() != "text/plain":
            continue
        if "attachment" in (part.get("Content-Disposition") or "").lower():
            continue
        try:
            raw = part.get_payload(decode=True) or b""
            charset = part.get_content_charset() or "utf-8"
            parts.append(raw.decode(charset, errors="replace"))
        except Exception:
            continue
        if sum(map(len, parts)) >= limit:
            break
    return "\n".join(parts)[:limit]


def guess_product(subject: str, body: str, account: str) -> str:
    text = f"{subject}\n{body}".lower()
    rules = [
        (r"palm|artificial plant|artificial tree|greenery|foliage|leaf|leaves", "仿真绿植/树叶"),
        (r"car|vehicle|auto part|automotive|ev\b|electric vehicle", "汽车/汽车配件"),
        (r"jewel|necklace|bracelet|earring|ring\b", "珠宝首饰"),
        (r"candle", "蜡烛"),
        (r"coating|paint|epoxy", "涂料"),
        (r"quartz|stone|countertop|slab", "石英石/板材"),
        (r"horse|stable|stall", "马厩/马房设备"),
    ]
    for pattern, label in rules:
        if re.search(pattern, text):
            return label
    if account in {"artificialplants@seajoysourcing.com", "greenery@seajoysourcing.com"}:
        return "仿真绿植（按邮箱用途推定）"
    return "待人工确认"


def choose_all_mail(client: imaplib.IMAP4_SSL) -> str:
    status, rows = client.list()
    if status != "OK":
        raise RuntimeError("unable to list IMAP mailboxes")
    for row in rows or []:
        text = row.decode(errors="replace")
        if "\\All" in text:
            match = re.search(r'"([^"]+)"\s*$', text)
            if match:
                return match.group(1)
            return text.rsplit(" ", 1)[-1].strip('"')
    return "[Gmail]/All Mail"


def gmail_raw_search(client: imaplib.IMAP4_SSL, query: str) -> list[bytes]:
    status, data = client.uid("search", None, "X-GM-RAW", f'"{query}"')
    if status != "OK":
        raise RuntimeError(f"Gmail search failed: {query}")
    return (data[0] or b"").split()


def fetch_header(client: imaplib.IMAP4_SSL, uid: bytes) -> tuple[int, Message]:
    status, data = client.uid(
        "fetch",
        uid,
        "(X-GM-THRID BODY.PEEK[HEADER.FIELDS (FROM TO CC SUBJECT DATE MESSAGE-ID IN-REPLY-TO REFERENCES)])",
    )
    if status != "OK":
        raise RuntimeError(f"header fetch failed for UID {uid.decode()}")
    meta, content = parse_fetch(data)
    thread_match = re.search(rb"X-GM-THRID\s+(\d+)", meta)
    if not thread_match:
        raise RuntimeError(f"thread id missing for UID {uid.decode()}")
    return int(thread_match.group(1)), email.message_from_bytes(content)


def fetch_headers_bulk(
    client: imaplib.IMAP4_SSL, uids: list[bytes], chunk_size: int = 200
) -> dict[bytes, tuple[int, Message]]:
    result: dict[bytes, tuple[int, Message]] = {}
    for start in range(0, len(uids), chunk_size):
        chunk = uids[start : start + chunk_size]
        if not chunk:
            continue
        uid_set = b",".join(chunk).decode()
        status, data = client.uid(
            "fetch",
            uid_set,
            "(UID X-GM-THRID BODY.PEEK[HEADER.FIELDS (FROM TO CC SUBJECT DATE MESSAGE-ID IN-REPLY-TO REFERENCES)])",
        )
        if status != "OK":
            raise RuntimeError("bulk header fetch failed")
        for item in data or []:
            if not isinstance(item, tuple):
                continue
            meta = item[0] if isinstance(item[0], bytes) else b""
            content = item[1] if isinstance(item[1], bytes) else b""
            uid_match = re.search(rb"UID\s+(\d+)", meta)
            thread_match = re.search(rb"X-GM-THRID\s+(\d+)", meta)
            if not uid_match or not thread_match:
                continue
            uid = uid_match.group(1)
            result[uid] = (int(thread_match.group(1)), email.message_from_bytes(content))
    return result


def fetch_full(client: imaplib.IMAP4_SSL, uid: bytes) -> Message:
    status, data = client.uid("fetch", uid, "(BODY.PEEK[])")
    if status != "OK":
        raise RuntimeError(f"message fetch failed for UID {uid.decode()}")
    _, content = parse_fetch(data)
    return email.message_from_bytes(content)


def is_external_customer(msg: Message, account: str) -> bool:
    senders = header_addresses(msg.get("From"))
    if not senders:
        return False
    sender = senders[0]
    local_domain = account.split("@", 1)[1]
    if sender == account or sender.endswith("@" + local_domain):
        return False
    blocked = ("mailer-daemon", "postmaster", "no-reply", "noreply", "notification", "bounce")
    if any(token in sender for token in blocked):
        return False
    subject = decode(msg.get("Subject")).lower()
    if any(token in subject for token in ("delivery status", "undeliverable", "automatic reply", "out of office")):
        return False
    return True


def reply_class(msg: Message, body: str, subject: str) -> tuple[str, str]:
    if subject.strip().lower() == "test":
        return "test", "outbound subject is test"
    auto_submitted = (msg.get("Auto-Submitted") or "").lower()
    precedence = (msg.get("Precedence") or "").lower()
    auto_headers = " ".join(
        msg.get(name, "")
        for name in (
            "X-Autoreply",
            "X-Autorespond",
            "X-Auto-Response-Suppress",
            "X-Loop",
        )
    ).lower()
    if auto_submitted and auto_submitted != "no":
        return "likely_auto", f"Auto-Submitted={auto_submitted}"
    if any(token in precedence for token in ("bulk", "junk", "list")):
        return "likely_auto", f"Precedence={precedence}"
    if auto_headers.strip():
        return "likely_auto", "auto-response header present"
    text = f"{decode(msg.get('Subject'))}\n{body}".lower()
    patterns = (
        "automatic reply",
        "automated reply",
        "auto-reply",
        "out of office",
        "away from the office",
        "thank you for contacting",
        "thank you for your email. we have received",
        "we have received your message",
        "this mailbox is not monitored",
        "do not reply to this email",
        "ticket has been created",
        "support request has been received",
    )
    if any(pattern in text for pattern in patterns):
        return "likely_auto", "generic automatic-response text"
    return "customer_reply", "no automatic-response signal"


def audit_account(account: str, password: str, days: int) -> dict:
    result = {
        "account": account,
        "login": "failed",
        "sent_messages": 0,
        "sent_threads": 0,
        "reply_threads": 0,
        "external_reply_messages": 0,
        "customer_reply_threads": 0,
        "likely_auto_threads": 0,
        "test_threads": 0,
        "records": [],
    }
    client = imaplib.IMAP4_SSL("imap.gmail.com", 993, timeout=30)
    try:
        client.login(account, password)
        result["login"] = "ok"
        mailbox = choose_all_mail(client)
        status, _ = client.select(f'"{mailbox}"', readonly=True)
        if status != "OK":
            raise RuntimeError(f"unable to select {mailbox}")
        sent_uids = gmail_raw_search(client, f"newer_than:{days}d in:sent")
        recent_uids = gmail_raw_search(client, f"newer_than:{days}d")
        result["sent_messages"] = len(sent_uids)
        headers = fetch_headers_bulk(client, recent_uids)
        sent_uid_set = set(sent_uids)
        all_by_thread: dict[int, list[tuple[bytes, Message]]] = defaultdict(list)
        for uid, (thread_id, msg) in headers.items():
            all_by_thread[thread_id].append((uid, msg))
        sent_by_thread: dict[int, list[tuple[bytes, Message]]] = defaultdict(list)
        for uid in sent_uid_set:
            if uid not in headers:
                continue
            thread_id, msg = headers[uid]
            sent_by_thread[thread_id].append((uid, msg))
        result["sent_threads"] = len(sent_by_thread)

        for thread_id, sent_items in sent_by_thread.items():
            thread_messages = all_by_thread.get(thread_id, [])
            inbound = [(uid, msg) for uid, msg in thread_messages if is_external_customer(msg, account)]
            if not inbound:
                continue
            first_sent_uid, first_sent_header = min(
                sent_items,
                key=lambda pair: message_date(pair[1]) or datetime.max.replace(tzinfo=timezone.utc),
            )
            first_sent = fetch_full(client, first_sent_uid)
            sent_date = message_date(first_sent_header)
            inbound_after = [
                (uid, msg)
                for uid, msg in inbound
                if not sent_date or not message_date(msg) or message_date(msg) >= sent_date
            ]
            if not inbound_after:
                continue
            result["reply_threads"] += 1
            result["external_reply_messages"] += len(inbound_after)
            subject = decode(first_sent.get("Subject"))
            body = safe_text(first_sent)
            classifications = []
            for inbound_uid, inbound_header in inbound_after:
                inbound_full = fetch_full(client, inbound_uid)
                classifications.append(reply_class(inbound_full, safe_text(inbound_full), subject))
            class_names = {name for name, _ in classifications}
            if "test" in class_names:
                thread_class = "test"
                result["test_threads"] += 1
            elif class_names and class_names <= {"likely_auto"}:
                thread_class = "likely_auto"
                result["likely_auto_threads"] += 1
            else:
                thread_class = "customer_reply"
                result["customer_reply_threads"] += 1
            client_emails = sorted({a for _, msg in inbound_after for a in header_addresses(msg.get("From"))})
            dates = [message_date(msg) for _, msg in inbound_after if message_date(msg)]
            result["records"].append(
                {
                    "thread_id": str(thread_id),
                    "message_id": first_sent.get("Message-ID", "").strip(),
                    "subject": subject,
                    "product": guess_product(subject, body, account),
                    "sent_at": sent_date.isoformat() if sent_date else None,
                    "client_emails": client_emails,
                    "reply_count": len(inbound_after),
                    "reply_class": thread_class,
                    "review_reason": "; ".join(sorted({reason for _, reason in classifications})),
                    "first_reply_at": min(dates).isoformat() if dates else None,
                    "last_reply_at": max(dates).isoformat() if dates else None,
                }
            )
    finally:
        try:
            client.logout()
        except Exception:
            pass
    return result


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--days", type=int, default=180)
    parser.add_argument("--account", choices=sorted(ACCOUNTS))
    parser.add_argument("--output", type=Path)
    args = parser.parse_args()
    markdown = fetch_credential_markdown()
    report = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "window_days": args.days,
        "safety": "read-only IMAP; credentials used in memory only",
        "accounts": [],
    }
    selected_accounts = (
        {args.account: ACCOUNTS[args.account]} if args.account else ACCOUNTS
    )
    for account, pattern in selected_accounts.items():
        try:
            password = extract_app_password(markdown, account, pattern)
            report["accounts"].append(audit_account(account, password, args.days))
        except Exception as exc:
            report["accounts"].append(
                {
                    "account": account,
                    "login": "failed",
                    "error": str(exc),
                    "sent_messages": 0,
                    "sent_threads": 0,
                    "reply_threads": 0,
                    "external_reply_messages": 0,
                    "customer_reply_threads": 0,
                    "likely_auto_threads": 0,
                    "test_threads": 0,
                    "records": [],
                }
            )
    if args.output:
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(report, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
