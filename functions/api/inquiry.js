// CF Pages Function: 询盘表单 serverless endpoint
// POST /api/inquiry
// 部署后：表单 submit → 触发飞书 webhook + 写飞书 base + 邮件给彩老板

// The notification email envelope is configured through environment values
// and never reflects who actually submitted the form.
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
const MAX_BODY_BYTES = 64 * 1024;
const MAX_MESSAGE_LENGTH = 5000;

function externalSideEffectsBlocked(env) {
  return String(env.DEPLOYMENT_ENV || '').toLowerCase() === 'preview'
    || String(env.DISABLE_EXTERNAL_NOTIFICATIONS || '').toLowerCase() === 'true';
}

function clean(value, max = 500) {
  return String(value ?? '').trim().slice(0, max);
}

function isValidEmail(value) {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function safePath(value, fallback = '') {
  try {
    const url = new URL(String(value || ''), 'https://evautopro.com');
    return url.origin === 'https://evautopro.com' ? url.pathname.slice(0, 500) : fallback;
  } catch {
    return fallback;
  }
}

function normalizeSubmission(data, sourcePage) {
  const normalized = {
    name: clean(data.name, 200),
    company: clean(data.company, 200),
    email: clean(data.email, 254).toLowerCase(),
    whatsapp: clean(data.whatsapp, 80),
    contact: clean(data.contact, 200),
    message: clean(data.message, MAX_MESSAGE_LENGTH),
    buyer_type: clean(data.buyer_type, 120),
    car_brand: clean(data.car_brand, 120),
    model_interested: clean(data.model_interested || data.brand || data.car_brand, 200),
    trim: clean(data.trim, 120),
    quantity: clean(data.quantity, 40),
    country: clean(data.country, 100),
    destination_country: clean(data.destination_country || data.target_market || data.country, 100),
    target_market: clean(data.target_market, 100),
    delivery_time: clean(data.delivery_time, 120),
    source: clean(data.source, 100),
    source_page: safePath(data.source_page, sourcePage),
    consent_provided: ['1', 'on', 'true', 'yes'].includes(clean(data.consent, 20).toLowerCase()),
    privacy_notice_version: '2026-08-23',
  };

  for (const prefix of ['first_touch_', 'last_touch_']) {
    for (const key of ['source', 'medium', 'campaign', 'term', 'content', 'captured_at']) {
      normalized[`${prefix}${key}`] = clean(data[`${prefix}${key}`], 500);
    }
    normalized[`${prefix}landing_page`] = safePath(data[`${prefix}landing_page`]);
  }

  return normalized;
}

async function checkedFetch(url, options, channel) {
  const response = await fetch(url, options);
  const text = await response.text();
  if (!response.ok) throw new Error(`${channel} HTTP ${response.status}`);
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

  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return new Response(JSON.stringify({ error: 'Cross-origin form submission is not allowed' }), {
      status: 403, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  }

  const contentLength = Number(request.headers.get('content-length'));
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return new Response(JSON.stringify({ error: 'Request body exceeds the 64 KB limit' }), {
      status: 413, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  }

  let data;
  try {
    const ct = request.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      data = await request.json();
    } else if (ct.includes('multipart/form-data') || ct.includes('application/x-www-form-urlencoded')) {
      const fd = await request.formData();
      if ([...fd.values()].some((value) => typeof value !== 'string')) {
        return new Response(JSON.stringify({ error: 'File uploads are not supported' }), {
          status: 415, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
        });
      }
      data = Object.fromEntries(fd.entries());
    } else {
      return new Response(JSON.stringify({ error: 'Unsupported content type' }), {
        status: 415, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
      });
    }
  } catch (e) {
    return new Response(JSON.stringify({ error: 'Invalid request body' }), {
      status: 400, headers: { 'content-type': 'application/json' },
    });
  }

  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    return new Response(JSON.stringify({ error: 'Request body must be an object' }), {
      status: 400, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  }
  if (new TextEncoder().encode(JSON.stringify(data)).byteLength > MAX_BODY_BYTES) {
    return new Response(JSON.stringify({ error: 'Request body exceeds the 64 KB limit' }), {
      status: 413, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  }

  // Basic spam filter
  if (data.honeypot) {
    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  }
  // Forms send a country-qualified `whatsapp` field, a dedicated `email`
  // field, and/or a legacy combined `contact` field. Accept the lead if any
  // one reachable channel is present.
  const candidateEmail = clean(data.email, 254).toLowerCase();
  const hasEmail = isValidEmail(candidateEmail);
  const hasWhatsapp = data.whatsapp && String(data.whatsapp).replace(/[^\d]/g, '').length >= 6;
  const hasContact = data.contact && String(data.contact).trim().length >= 5;
  if (!hasEmail && !hasWhatsapp && !hasContact) {
    return new Response(JSON.stringify({ error: 'Valid email or WhatsApp contact required' }), {
      status: 400, headers: { 'content-type': 'application/json' },
    });
  }
  if (!env.INQUIRIES) {
    return new Response(JSON.stringify({ ok: false, error: 'Inquiry storage is not configured' }), {
      status: 503,
      headers: { 'content-type': 'application/json', 'access-control-allow-origin': 'https://evautopro.com' },
    });
  }

  // Preview must stay useful even if production secrets were inherited by
  // mistake. In that mode, do not leak even the synthetic email domain to an
  // external MX lookup and do not invoke any notification provider below.
  const blockExternalEffects = externalSideEffectsBlocked(env);
  const emailCheck = hasEmail && !blockExternalEffects
    ? await checkEmailDomain(candidateEmail)
    : { checked: false, valid: false, domain: null };
  const emailLooksFake = hasEmail && emailCheck.checked && !emailCheck.valid;

  const requestedId = clean(data.submission_id, 64);
  const leadId = /^[0-9a-f]{8}-[0-9a-f-]{27,36}$/i.test(requestedId) ? requestedId : crypto.randomUUID();
  const sourcePage = safePath(request.headers.get('referer'));
  data = normalizeSubmission(data, sourcePage);
  const destinationCountry = data.destination_country;
  const visitorIpCountry = clean(request.headers.get('cf-ipcountry') || 'unknown', 10);
  const modelInterested = data.model_interested;

  // Enrich with normalized lead and attribution data. Form selections and
  // Cloudflare's IP-derived country intentionally use separate fields.
  const enriched = {
    ...data,
    lead_id: leadId,
    ts: new Date().toISOString(),
    destination_country: destinationCountry,
    visitor_ip_country: visitorIpCountry,
    model_interested: modelInterested,
    source_page: data.source_page,
    email_domain_has_mx: emailCheck.checked ? emailCheck.valid : null,
  };

  const existing = await env.INQUIRIES.get(`inquiry:${leadId}`);
  let existingLead = null;
  try { existingLead = existing ? JSON.parse(existing) : null; } catch (_) {}
  if (existingLead?.delivery_status === 'saved') {
    const notificationDelivered = existingLead.notification_status === 'delivered';
    return new Response(JSON.stringify({
      ok: true,
      lead_id: leadId,
      duplicate: true,
      notification_pending: !notificationDelivered,
      message: notificationDelivered ? 'Thank you! Our team will reply within 24 hours.' : 'Thank you! Your inquiry has been safely received.',
    }), {
      status: notificationDelivered ? 200 : 202,
      headers: { 'content-type': 'application/json', 'access-control-allow-origin': 'https://evautopro.com' },
    });
  }

  try {
    await env.INQUIRIES.put(`inquiry:${leadId}`, JSON.stringify({ ...enriched, delivery_status: 'received', notification_status: 'pending' }));
  } catch (error) {
    console.error(JSON.stringify({ event: 'inquiry_storage_failed', lead_id: leadId, error: String(error) }));
    return new Response(JSON.stringify({ ok: false, error: 'We could not safely save your inquiry. Please retry or contact us on WhatsApp.' }), {
      status: 503,
      headers: { 'content-type': 'application/json', 'access-control-allow-origin': 'https://evautopro.com' },
    });
  }

  // Three independent secondary notification/storage channels. The KV write
  // above is required and completes first, so a downstream outage cannot lose
  // the inquiry. Secondary channels run concurrently because their outcomes
  // do not depend on each other; one slow/hung dependency no longer stalls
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

  // ---- 1. 推飞书机器人（cc-notify 等价） ----
  if (env.FEISHU_WEBHOOK && !blockExternalEffects) {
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
  if (!blockExternalEffects && env.FEISHU_BASE_TOKEN && env.FEISHU_TABLE_ID && env.FEISHU_APP_ID && env.FEISHU_APP_SECRET) {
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
            '表单来源': enriched.source,
            '来源页': enriched.source_page,
            '来源渠道': clean(data.last_touch_source || data.first_touch_source, 100),
          },
        }),
      }, 'Feishu Base');
      if (baseResult.code !== 0) throw new Error(`Feishu Base code ${baseResult.code}`);
    });
  }

  // ---- 3. 邮件通知（用 Resend，可选） ----
  if (!blockExternalEffects && env.RESEND_API_KEY && env.INQUIRY_EMAIL_FROM && env.INQUIRY_EMAIL_TO) {
    runChannel('email', false, async () => {
      await checkedFetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'authorization': `Bearer ${env.RESEND_API_KEY}`,
          'content-type': 'application/json',
        },
        signal: AbortSignal.timeout(TIMEOUT_MS),
        body: JSON.stringify({
          from: env.INQUIRY_EMAIL_FROM,
          to: [env.INQUIRY_EMAIL_TO],
          ...(hasEmail ? { reply_to: data.email } : {}),
          subject: `${emailLooksFake ? '⚠️ [邮箱可能无效] ' : ''}🚗 新询盘 · ${data.name || ''} from ${destinationCountry || visitorIpCountry}`,
          html:
            (emailLooksFake
              ? `<p style="color:#b91c1c;font-weight:bold;">⚠️ ${escapeHtml(data.email)} 的域名 "${escapeHtml(emailCheck.domain)}" 查不到MX记录，这个邮箱大概率是假的/打错的，回信前先跟WhatsApp核实一下</p>`
              : '') +
            Object.entries(data).map(([k, v]) => `<p><b>${escapeHtml(k)}</b>: ${escapeHtml(v)}</p>`).join('') +
            `<hr/><p style="color:#6b7280;font-size:12px;">Lead ID: ${escapeHtml(leadId)}<br/>表单来源: ${escapeHtml(enriched.source) || '(未标记)'}<br/>来源页: ${escapeHtml(enriched.source_page) || '(referer 为空)'}<br/>` +
            `目标国家: ${escapeHtml(destinationCountry)}<br/>国家(粗粒度定位): ${escapeHtml(visitorIpCountry)}<br/>时间: ${escapeHtml(enriched.ts)}</p>`,
        }),
      }, 'Resend');
    });
  }

  if (blockExternalEffects) {
    console.log(JSON.stringify({
      event: 'inquiry_external_side_effects_blocked',
      lead_id: leadId,
      deployment_env: clean(env.DEPLOYMENT_ENV || 'unspecified', 40),
    }));
  }

  const results = await Promise.all(channels);
  const notificationDelivered = results.some((result) => result.ok && ['feishu_webhook', 'email'].includes(result.name));
  try {
    await env.INQUIRIES.put(`inquiry:${leadId}`, JSON.stringify({
      ...enriched,
      delivery_status: 'saved',
      notification_status: notificationDelivered ? 'delivered' : 'pending',
      channel_results: results,
    }));
  } catch (error) {
    console.error(JSON.stringify({ event: 'inquiry_status_update_failed', lead_id: leadId, error: String(error) }));
  }
  console.log(JSON.stringify({ event: 'inquiry_processed', lead_id: leadId, notification_delivered: notificationDelivered, channels: results }));

  return new Response(JSON.stringify({
    ok: true,
    lead_id: leadId,
    notification_pending: !notificationDelivered,
    message: notificationDelivered ? 'Thank you! Our team will reply within 24 hours.' : 'Thank you! Your inquiry has been safely received.',
  }), {
    status: notificationDelivered ? 200 : 202,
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
