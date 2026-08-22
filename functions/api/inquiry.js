// CF Pages Function: 询盘表单 serverless endpoint
// POST /api/inquiry
// 部署后：表单 submit → 触发飞书 webhook + 写飞书 base + 邮件给彩老板

// The notification email's envelope (from/to) never reflects who actually
// submitted the form — it's always onboarding@resend.dev -> gacaicai@gmail.com.
// The only place the visitor's real address shows up is the plain-text
// `email` field they typed, which could be a typo or fake. An MX lookup on
// that domain is a cheap, real signal: no MX record means mail to that
// address will bounce no matter what, so it's worth flagging inline.
// Every value below comes straight from an anonymous public form submission.
// It gets interpolated into an HTML email body, so it must be escaped —
// otherwise a submitter can inject markup (e.g. a fake "click here to
// verify" link) into the notification Philip reads in his inbox.
function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  }[c]));
}

// Same reasoning as escapeHtml(), for the Feishu card's lark_md (markdown-lite)
// renderer instead of HTML — it natively interprets **bold**, [text](url)
// hyperlinks and <at id=all></at> mass-mentions, so an unescaped visitor
// field could inject a phishing link or an @everyone ping into the internal
// notification channel.
function escapeLarkMd(str) {
  return String(str ?? '').replace(/[\\*_~`<>[\]]/g, (c) => '\\' + c);
}

// 5s timeout on every outbound call — none of these are essential to the
// visitor's own response, but an unbounded fetch() to a slow dependency
// would otherwise stall the whole Function on every single submission.
const TIMEOUT_MS = 5000;

function clean(value, max = 500) {
  return String(value ?? '').trim().slice(0, max);
}

async function checkedFetch(url, options, channel) {
  const response = await fetch(url, options);
  const text = await response.text();
  if (!response.ok) throw new Error(`${channel} HTTP ${response.status}: ${text.slice(0, 200)}`);
  return text ? JSON.parse(text) : {};
}

async function checkEmailDomain(email) {
  const domain = String(email || '').split('@')[1];
  if (!domain) return { checked: false, valid: false, domain: null };
  try {
    const resp = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`, {
      headers: { accept: 'application/dns-json' },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    const json = await resp.json();
    const valid = Array.isArray(json.Answer) && json.Answer.length > 0;
    return { checked: true, valid, domain };
  } catch (e) {
    return { checked: false, valid: false, domain };
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let data;
  try {
    const ct = request.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      data = await request.json();
    } else {
      const fd = await request.formData();
      data = Object.fromEntries(fd.entries());
    }
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Invalid request body' }), {
      status: 400, headers: { 'content-type': 'application/json' },
    });
  }

  // Basic spam filter
  if (data.honeypot) {
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }
  // Forms send a country-qualified `whatsapp` field, a dedicated `email`
  // field, and/or a legacy combined `contact` field. Accept the lead if any
  // one reachable channel is present.
  const hasEmail = data.email && data.email.includes('@');
  const hasWhatsapp = data.whatsapp && String(data.whatsapp).replace(/[^\d]/g, '').length >= 6;
  const hasContact = data.contact && String(data.contact).trim().length >= 5;
  if (!hasEmail && !hasWhatsapp && !hasContact) {
    return new Response(JSON.stringify({ error: 'Valid email or WhatsApp contact required' }), {
      status: 400, headers: { 'content-type': 'application/json' },
    });
  }

  const emailCheck = hasEmail ? await checkEmailDomain(data.email) : { checked: false, valid: false, domain: null };
  const emailLooksFake = hasEmail && emailCheck.checked && !emailCheck.valid;

  const requestedId = clean(data.submission_id, 64);
  const leadId = /^[0-9a-f]{8}-[0-9a-f-]{27,36}$/i.test(requestedId) ? requestedId : crypto.randomUUID();
  const destinationCountry = clean(data.destination_country || data.target_market || data.country, 100);
  const visitorIpCountry = clean(request.headers.get('cf-ipcountry') || 'unknown', 10);
  const modelInterested = clean(data.model_interested || data.brand || data.car_brand, 200);

  // Enrich with normalized lead and attribution data. Form selections and
  // Cloudflare's IP-derived country intentionally use separate fields.
  const enriched = {
    ...data,
    lead_id: leadId,
    ts: new Date().toISOString(),
    ip: request.headers.get('cf-connecting-ip') || 'unknown',
    destination_country: destinationCountry,
    visitor_ip_country: visitorIpCountry,
    model_interested: modelInterested,
    ua: request.headers.get('user-agent') || 'unknown',
    referer: request.headers.get('referer') || '',
    email_domain_has_mx: emailCheck.checked ? emailCheck.valid : null,
  };

  if (env.INQUIRIES?.get) {
    const existing = await env.INQUIRIES.get(`inquiry:${leadId}`);
    let existingLead = null;
    try { existingLead = existing ? JSON.parse(existing) : null; } catch (_) {}
    if (existingLead?.delivery_status === 'saved') {
      return new Response(JSON.stringify({ ok: true, lead_id: leadId, duplicate: true, message: 'Thank you! Our team will reply within 24 hours.' }), {
        status: 200,
        headers: { 'content-type': 'application/json', 'access-control-allow-origin': 'https://evautopro.com' },
      });
    }
  }

  // Four independent notification/storage channels. None of their outcomes
  // depend on each other, so they run concurrently via Promise.allSettled
  // instead of sequential awaits — one slow/hung dependency no longer stalls
  // every other channel or the visitor's own response.
  const channels = [];
  const runChannel = (name, durable, task) => {
    channels.push((async () => {
      try {
        await task();
        return { name, durable, ok: true };
      } catch (error) {
        console.error(JSON.stringify({ event: 'inquiry_channel_failed', lead_id: leadId, channel: name, error: String(error) }));
        return { name, durable, ok: false };
      }
    })());
  };

  // ---- 0. KV backup (INQUIRIES binding) — every lead is stored even when
  //         no notification channel is configured yet ----
  if (env.INQUIRIES) {
    runChannel('kv', true, async () => {
      await env.INQUIRIES.put(`inquiry:${leadId}`, JSON.stringify({ ...enriched, delivery_status: 'received' }));
    });
  }

  // ---- 1. 推飞书机器人（cc-notify 等价） ----
  if (env.FEISHU_WEBHOOK) {
    runChannel('feishu_webhook', false, async () => {
      const result = await checkedFetch(env.FEISHU_WEBHOOK, {
        method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(TIMEOUT_MS), body: JSON.stringify({
        msg_type: 'interactive',
        card: {
          header: { template: 'red', title: { tag: 'plain_text', content: '🚗 新询盘 evautopro.com' } },
          elements: [
            { tag: 'div', text: { tag: 'lark_md', content:
              `**Lead ID**: ${escapeLarkMd(leadId)}\n` +
              `**${escapeLarkMd(data.name) || '匿名'}** · ${escapeLarkMd(data.company) || '-'} · ${escapeLarkMd(destinationCountry || visitorIpCountry)}\n` +
              `**Email**: ${escapeLarkMd(data.email)}\n` +
              `**WhatsApp**: ${escapeLarkMd(data.whatsapp) || '-'}\n` +
              `**Model**: ${escapeLarkMd(modelInterested) || '-'}\n` +
              `**Qty**: ${escapeLarkMd(data.quantity) || '-'}\n` +
              `**Market**: ${escapeLarkMd(destinationCountry) || '-'}\n` +
              `**Source**: ${escapeLarkMd(data.last_touch_source || data.first_touch_source) || '-'}\n\n` +
              `**Message**:\n${escapeLarkMd(data.message) || '-'}` } },
          ],
        },
      }) }, 'Feishu webhook');
      if (result.code !== undefined && result.code !== 0) throw new Error(`Feishu webhook code ${result.code}`);
      if (result.StatusCode !== undefined && result.StatusCode !== 0) throw new Error(`Feishu webhook status ${result.StatusCode}: ${result.StatusMessage || ''}`);
    });
  }

  // ---- 2. 写飞书 Base 询盘表（可选） ----
  if (env.FEISHU_BASE_TOKEN && env.FEISHU_TABLE_ID) {
    runChannel('feishu_base', true, async () => {
      const tokenResult = await checkedFetch('https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        body: JSON.stringify({
          app_id: env.FEISHU_APP_ID,
          app_secret: env.FEISHU_APP_SECRET,
        }),
      }, 'Feishu token');
      if (tokenResult.code !== 0 || !tokenResult.tenant_access_token) throw new Error(`Feishu token code ${tokenResult.code}`);

      const baseResult = await checkedFetch(`https://open.feishu.cn/open-apis/bitable/v1/apps/${env.FEISHU_BASE_TOKEN}/tables/${env.FEISHU_TABLE_ID}/records`, {
        method: 'POST',
        headers: {
          'authorization': `Bearer ${tokenResult.tenant_access_token}`,
          'content-type': 'application/json',
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        body: JSON.stringify({
          fields: {
            '询盘ID': leadId,
            '姓名': data.name || '',
            '公司': data.company || '',
            '邮箱': data.email,
            'WhatsApp': data.whatsapp || '',
            '国家': destinationCountry || visitorIpCountry,
            '关注车型': modelInterested,
            '数量': Number(data.quantity) || 0,
            '目标市场': destinationCountry,
            '留言': data.message || '',
            '时间': Date.now(),
            'IP': enriched.ip,
            '来源页': enriched.referer,
            '来源渠道': clean(data.last_touch_source || data.first_touch_source, 100),
          },
        }),
      }, 'Feishu Base');
      if (baseResult.code !== 0) throw new Error(`Feishu Base code ${baseResult.code}`);
    });
  }

  // ---- 3. 邮件通知（用 Resend，可选） ----
  if (env.RESEND_API_KEY) {
    runChannel('email', false, async () => {
      await checkedFetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'authorization': `Bearer ${env.RESEND_API_KEY}`,
          'content-type': 'application/json',
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        body: JSON.stringify({
          from: 'EV Auto Pro <onboarding@resend.dev>',
          to: ['gacaicai@gmail.com'],
          ...(hasEmail ? { reply_to: data.email } : {}),
          subject: `${emailLooksFake ? '⚠️ [邮箱可能无效] ' : ''}🚗 新询盘 · ${data.name || ''} from ${destinationCountry || visitorIpCountry}`,
          html:
            (emailLooksFake
              ? `<p style="color:#b91c1c;font-weight:bold;">⚠️ ${escapeHtml(data.email)} 的域名 "${escapeHtml(emailCheck.domain)}" 查不到MX记录，这个邮箱大概率是假的/打错的，回信前先跟WhatsApp核实一下</p>`
              : '') +
            Object.entries(data).map(([k, v]) => `<p><b>${escapeHtml(k)}</b>: ${escapeHtml(v)}</p>`).join('') +
            `<hr/><p style="color:#6b7280;font-size:12px;">Lead ID: ${escapeHtml(leadId)}<br/>来源页: ${escapeHtml(enriched.referer) || '(direct / no referrer)'}<br/>` +
            `目标国家: ${escapeHtml(destinationCountry)}<br/>国家(IP定位): ${escapeHtml(visitorIpCountry)}<br/>IP: ${escapeHtml(enriched.ip)}<br/>时间: ${escapeHtml(enriched.ts)}</p>`,
        }),
      }, 'Resend');
    });
  }

  const results = await Promise.all(channels);
  const durableSaved = results.some((result) => result.ok && result.durable);
  if (env.INQUIRIES && results.some((result) => result.name === 'kv' && result.ok)) {
    try {
      await env.INQUIRIES.put(`inquiry:${leadId}`, JSON.stringify({ ...enriched, delivery_status: durableSaved ? 'saved' : 'failed', channel_results: results }));
    } catch (error) {
      console.error(JSON.stringify({ event: 'inquiry_status_update_failed', lead_id: leadId, error: String(error) }));
    }
  }
  console.log(JSON.stringify({ event: 'inquiry_processed', lead_id: leadId, durable_saved: durableSaved, channels: results }));

  if (!durableSaved) {
    return new Response(JSON.stringify({ ok: false, error: 'We could not safely save your inquiry. Please retry or contact us on WhatsApp.' }), {
      status: 503,
      headers: { 'content-type': 'application/json', 'access-control-allow-origin': 'https://evautopro.com' },
    });
  }

  return new Response(JSON.stringify({ ok: true, lead_id: leadId, message: 'Thank you! Our team will reply within 24 hours.' }), {
    status: 200,
    headers: { 'content-type': 'application/json', 'access-control-allow-origin': 'https://evautopro.com' },
  });
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 200,
    headers: {
      'access-control-allow-origin': 'https://evautopro.com',
      'access-control-allow-methods': 'POST, OPTIONS',
      'access-control-allow-headers': 'content-type',
    },
  });
}

export async function onRequestGet() {
  return new Response(JSON.stringify({ error: 'Method Not Allowed' }), {
    status: 405,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'no-store',
      'allow': 'POST, OPTIONS',
      'access-control-allow-origin': 'https://evautopro.com',
    },
  });
}

export const onRequestHead = onRequestGet;
export const onRequestPut = onRequestGet;
export const onRequestPatch = onRequestGet;
export const onRequestDelete = onRequestGet;
