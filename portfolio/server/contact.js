const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_TO = "contact@ayoubkaddioui.dev";
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 5;

const hitsByIp = new Map();

export function resetContactRateLimit() {
  hitsByIp.clear();
}

export function getContactProvider(env = process.env) {
  const resendKey = env.RESEND_API_KEY?.trim();
  const from = env.CONTACT_FROM_EMAIL?.trim();
  if (resendKey && from) return "resend";

  if (formspreeEndpoint(env.FORMSPREE_FORM_ID)) return "formspree";
  return null;
}

export function validateContact(input) {
  const name = asText(input?.name, 200);
  const email = asText(input?.email, 320);
  const message = asText(input?.message, 5000);
  const company = asText(input?.company, 200);

  if (
    exceeds(input?.name, 200) ||
    exceeds(input?.email, 320) ||
    exceeds(input?.message, 5000) ||
    exceeds(input?.company, 200)
  ) {
    return { ok: false, error: "Message is too long." };
  }

  // Honeypot: pretend the message was accepted so bots learn nothing.
  if (company) return { ok: true, honeypot: true };

  if (!name) {
    return { ok: false, error: "Enter your name so I know who reached out." };
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (message.length < 10) {
    return {
      ok: false,
      error: "Add a bit more detail (at least 10 characters).",
    };
  }

  return { ok: true, name, email, message };
}

export async function handleContact({
  method,
  headers = {},
  env = process.env,
  body,
  ip = "unknown",
  fetchImpl = fetch,
}) {
  const provider = getContactProvider(env);

  if (method === "GET" || method === "HEAD") {
    return { status: 200, body: { configured: Boolean(provider) } };
  }

  if (method !== "POST") {
    return { status: 405, body: { ok: false, error: "Method not allowed." } };
  }

  const contentType = headerValue(headers, "content-type");
  if (!contentType.includes("application/json")) {
    return { status: 415, body: { ok: false, error: "Send the message as JSON." } };
  }

  const payload = parseBody(body);
  if (!payload) {
    return { status: 400, body: { ok: false, error: "The message could not be read." } };
  }

  const validated = validateContact(payload);
  if (!validated.ok) {
    return { status: 400, body: { ok: false, error: validated.error } };
  }
  if (validated.honeypot) {
    return { status: 200, body: { ok: true } };
  }

  if (!provider) {
    return {
      status: 503,
      body: {
        ok: false,
        configured: false,
        error: "Contact form email delivery is not configured.",
      },
    };
  }

  if (isRateLimited(ip)) {
    return {
      status: 429,
      body: {
        ok: false,
        error: "Too many messages just now. Please email me directly.",
      },
    };
  }

  try {
    if (provider === "resend") {
      await sendWithResend(env, validated, fetchImpl);
    } else {
      await sendWithFormspree(env, validated, fetchImpl);
    }
  } catch (error) {
    const detail = error instanceof Error ? error.message : "unknown";
    console.error(`Contact delivery failed: ${detail}`);
    return {
      status: 502,
      body: {
        ok: false,
        error: "Delivery failed right now. Please email me directly.",
      },
    };
  }

  return { status: 200, body: { ok: true } };
}

function sendWithResend(env, message, fetchImpl) {
  const to = env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO;
  return postJson(
    fetchImpl,
    "https://api.resend.com/emails",
    {
      from: env.CONTACT_FROM_EMAIL.trim(),
      to: [to],
      reply_to: message.email,
      subject: `Portfolio message from ${oneLine(message.name)}`,
      text: `Name: ${message.name}\nEmail: ${message.email}\n\n${message.message}`,
    },
    {
      authorization: `Bearer ${env.RESEND_API_KEY.trim()}`,
    },
    "resend"
  );
}

function sendWithFormspree(env, message, fetchImpl) {
  const endpoint = formspreeEndpoint(env.FORMSPREE_FORM_ID);
  return postJson(
    fetchImpl,
    endpoint,
    {
      name: message.name,
      email: message.email,
      message: message.message,
      _replyto: message.email,
      _subject: `Portfolio message from ${oneLine(message.name)}`,
    },
    {},
    "formspree"
  );
}

async function postJson(fetchImpl, url, payload, extraHeaders, provider) {
  const response = await fetchImpl(url, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      ...extraHeaders,
    },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`${provider} responded ${response.status}`);
  }
}

function formspreeEndpoint(value) {
  const trimmed = value?.trim() ?? "";
  if (!trimmed) return null;
  if (/^https:\/\/formspree\.io\/f\/[A-Za-z0-9]+$/.test(trimmed)) return trimmed;
  if (/^[A-Za-z0-9]+$/.test(trimmed)) return `https://formspree.io/f/${trimmed}`;
  return null;
}

function parseBody(body) {
  if (typeof body === "string") {
    if (!body.trim()) return null;
    try {
      const parsed = JSON.parse(body);
      return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }
  if (body && typeof body === "object" && !Array.isArray(body)) return body;
  return null;
}

function asText(value, max) {
  return String(value ?? "").trim().slice(0, max);
}

function exceeds(value, max) {
  return String(value ?? "").trim().length > max;
}

function oneLine(value) {
  return value.replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim();
}

function headerValue(headers, name) {
  if (!headers) return "";
  const direct = headers[name] ?? headers[name.toLowerCase()];
  if (Array.isArray(direct)) return direct.join(",");
  return String(direct ?? "");
}

function isRateLimited(ip) {
  const now = Date.now();
  const recent = (hitsByIp.get(ip) || []).filter((stamp) => now - stamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) {
    hitsByIp.set(ip, recent);
    return true;
  }
  recent.push(now);
  hitsByIp.set(ip, recent);
  if (hitsByIp.size > 500) {
    const oldest = hitsByIp.keys().next().value;
    hitsByIp.delete(oldest);
  }
  return false;
}
