// Cloudflare Pages Function: POST /api/inquiry
// Server-side sanitization, per-IP rate limiting, and webhook forwarding (zero exposed client secrets)
const ipHits = new Map();

function sanitize(str, maxLen = 1200) {
  return String(str || "")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLen);
}

export async function onRequestPost(context) {
  const { request, env } = context;
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const recent = (ipHits.get(ip) || []).filter((t) => now - t < windowMs);

  if (recent.length >= 5) {
    return new Response(JSON.stringify({ ok: false, error: "Rate limit exceeded. Please call (818) 233-1899 or email jake@anytingpossible.com." }), {
      status: 429,
      headers: { "Content-Type": "application/json" }
    });
  }
  recent.push(now);
  ipHits.set(ip, recent);

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "Invalid JSON payload" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  const clean = {
    name: sanitize(body.name, 120),
    business: sanitize(body.business, 160),
    contactInfo: sanitize(body.contactInfo, 160),
    interest: sanitize(body.interest, 80),
    callbackWindow: sanitize(body.callbackWindow, 80),
    sopLang: sanitize(body.sopLang, 40),
    painPoint: sanitize(body.painPoint, 1500),
    uiLang: sanitize(body.uiLang, 10),
    submittedAt: new Date().toISOString()
  };

  if (!clean.name || !clean.business || !clean.contactInfo || !clean.painPoint) {
    return new Response(JSON.stringify({ ok: false, error: "Missing required fields" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  if (env && env.INQUIRY_WEBHOOK_URL) {
    const resp = await fetch(env.INQUIRY_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(clean)
    });
    if (!resp.ok) {
      return new Response(JSON.stringify({ ok: false, error: "Upstream webhook unavailable" }), {
        status: 502,
        headers: { "Content-Type": "application/json" }
      });
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  }

  return new Response(JSON.stringify({ ok: false, fallback: "mailto" }), {
    status: 503,
    headers: { "Content-Type": "application/json" }
  });
}
