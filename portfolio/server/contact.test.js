import assert from "node:assert/strict";
import test from "node:test";
import {
  getContactProvider,
  handleContact,
  resetContactRateLimit,
  validateContact,
} from "./contact.js";

const resendEnv = {
  RESEND_API_KEY: "re_test_key",
  CONTACT_FROM_EMAIL: "Ayoub Kaddioui <contact@ayoubkaddioui.dev>",
  CONTACT_TO_EMAIL: "contact@ayoubkaddioui.dev",
};

function jsonRequest(body, env = resendEnv, ip = "203.0.113.10") {
  return handleContact({
    method: "POST",
    headers: { "content-type": "application/json" },
    env,
    body,
    ip,
    fetchImpl: async () => ({ ok: true, status: 200 }),
  });
}

test("provider selection prefers Resend, then Formspree", () => {
  assert.equal(getContactProvider({}), null);
  assert.equal(getContactProvider({ RESEND_API_KEY: "re_x" }), null);
  assert.equal(getContactProvider(resendEnv), "resend");
  assert.equal(
    getContactProvider({ FORMSPREE_FORM_ID: "abcXYZ12" }),
    "formspree"
  );
  assert.equal(
    getContactProvider({ FORMSPREE_FORM_ID: "https://formspree.io/f/abcXYZ12" }),
    "formspree"
  );
  assert.equal(getContactProvider({ FORMSPREE_FORM_ID: "not a url" }), null);
  assert.equal(
    getContactProvider({ ...resendEnv, FORMSPREE_FORM_ID: "abcXYZ12" }),
    "resend"
  );
});

test("validation and honeypot", () => {
  assert.equal(validateContact({ name: "", email: "", message: "" }).ok, false);
  assert.equal(
    validateContact({
      name: "Ada",
      email: "ada@example.com",
      message: "short",
    }).ok,
    false
  );
  const accepted = validateContact({
    name: "Ada Lovelace",
    email: "ada@example.com",
    message: "We have a backend internship opening.",
  });
  assert.equal(accepted.ok, true);
  assert.equal(accepted.honeypot, undefined);

  const trapped = validateContact({
    name: "Bot",
    email: "bot@example.com",
    message: "buy followers now please",
    company: "Acme",
  });
  assert.equal(trapped.honeypot, true);
});

test("GET reports whether delivery is configured", async () => {
  const ready = await handleContact({ method: "GET", env: resendEnv });
  assert.deepEqual(ready, { status: 200, body: { configured: true } });

  const missing = await handleContact({ method: "GET", env: {} });
  assert.deepEqual(missing, { status: 200, body: { configured: false } });
});

test("honeypot does not call the provider", async () => {
  let called = false;
  const result = await handleContact({
    method: "POST",
    headers: { "content-type": "application/json" },
    env: resendEnv,
    body: {
      name: "Bot",
      email: "bot@example.com",
      message: "buy followers now please",
      company: "Acme",
    },
    fetchImpl: async () => {
      called = true;
      return { ok: true, status: 200 };
    },
  });
  assert.equal(result.status, 200);
  assert.equal(result.body.ok, true);
  assert.equal(called, false);
});

test("unconfigured POST does not pretend the message was sent", async () => {
  const result = await jsonRequest(
    {
      name: "Ada Lovelace",
      email: "ada@example.com",
      message: "We have a backend internship opening.",
    },
    {}
  );
  assert.equal(result.status, 503);
  assert.equal(result.body.configured, false);
});

test("Resend delivery sends reply-to and strips subject newlines", async () => {
  let captured;
  const result = await handleContact({
    method: "POST",
    headers: { "content-type": "application/json" },
    env: resendEnv,
    body: {
      name: "Ada\nLovelace",
      email: "ada@example.com",
      message: "We have a backend internship opening.",
    },
    ip: "203.0.113.20",
    fetchImpl: async (url, options) => {
      captured = { url, options };
      return { ok: true, status: 200 };
    },
  });

  assert.equal(result.status, 200);
  assert.equal(captured.url, "https://api.resend.com/emails");
  const payload = JSON.parse(captured.options.body);
  assert.equal(payload.reply_to, "ada@example.com");
  assert.equal(payload.subject.includes("\n"), false);
  assert.deepEqual(payload.to, ["contact@ayoubkaddioui.dev"]);
  assert.equal(captured.options.headers.authorization, "Bearer re_test_key");
});

test("rate limit blocks repeated delivery attempts", async () => {
  resetContactRateLimit();
  const message = {
    name: "Ada Lovelace",
    email: "ada@example.com",
    message: "We have a backend internship opening.",
  };
  for (let attempt = 0; attempt < 5; attempt += 1) {
    const result = await jsonRequest(message, resendEnv, "203.0.113.30");
    assert.equal(result.status, 200);
  }
  const blocked = await jsonRequest(message, resendEnv, "203.0.113.30");
  assert.equal(blocked.status, 429);
  resetContactRateLimit();
});
