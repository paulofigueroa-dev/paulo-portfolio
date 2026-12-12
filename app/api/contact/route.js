// Contact form handler: validates the message and delivers it by email through Resend.

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Best-effort rate limit per IP (resets when the serverless instance is recycled).
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 1000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const fail = (error, status) => Response.json({ error }, { status });

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return fail('Invalid request.', 400);
  }

  // Honeypot: bots fill the hidden "company" field. Pretend success.
  if (body?.company) return Response.json({ ok: true });

  const data = {};
  for (const key of Object.keys(LIMITS)) {
    const value = typeof body?.[key] === 'string' ? body[key].trim() : '';
    if (value.length > LIMITS[key]) return fail(`Your ${key} is too long.`, 400);
    data[key] = value;
  }

  if (!data.name || !data.subject) return fail('Please fill in every field.', 400);
  if (!EMAIL_RE.test(data.email)) return fail('Please enter a valid email address.', 400);
  if (data.message.length < 10) return fail('Your message is too short.', 400);

  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'unknown';
  if (rateLimited(ip)) return fail('Too many messages in a short time. Please try again later.', 429);

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('[contact] RESEND_API_KEY is not set');
    return fail('Sorry, the form isn\'t working at the moment.', 503);
  }

  const to = process.env.CONTACT_TO_EMAIL || 'pauloofigueroa@gmail.com';
  const from = process.env.CONTACT_FROM_EMAIL || 'Portfolio <onboarding@resend.dev>';

  const text = `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`;
  const html = `
    <div style="font-family:system-ui,sans-serif;font-size:15px;line-height:1.6;color:#111">
      <h2 style="margin:0 0 12px">New message from your portfolio</h2>
      <p style="margin:0"><strong>Name:</strong> ${escapeHtml(data.name)}</p>
      <p style="margin:0"><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p style="margin:0 0 16px"><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message)}</p>
    </div>`;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Portfolio: ${data.subject}`,
        text,
        html,
      }),
    });
    if (!res.ok) {
      console.error('[contact] Resend error', res.status, await res.text());
      return fail('Your message could not be sent.', 502);
    }
  } catch (err) {
    console.error('[contact] Network error', err);
    return fail('Your message could not be sent.', 502);
  }

  return Response.json({ ok: true });
}
