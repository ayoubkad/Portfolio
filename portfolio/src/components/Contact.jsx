import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { CONTACT_PARTS, SITE_META } from "../data/portfolioData";

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function validateField(field, value) {
  const trimmed = value.trim();
  if (field === "name") {
    return trimmed ? "" : "Enter your name so I know who reached out.";
  }
  if (field === "email") {
    if (!trimmed) return "Enter an email address so I can reply.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return "Enter a valid email address (for example, name@company.com).";
    }
    return "";
  }
  if (field === "message") {
    if (!trimmed) return "Enter a brief message about your role or project.";
    if (trimmed.length < 10) {
      return "Add a bit more detail (at least 10 characters).";
    }
    return "";
  }
  return "";
}

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
    company: "", // honeypot
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: null, text: "" });
  const [isSending, setIsSending] = useState(false);
  const [delivery, setDelivery] = useState("unknown");

  const [copiedKey, setCopiedKey] = useState(null);
  const [phoneRevealed, setPhoneRevealed] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const announceTimerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  // Assemble direct contact strings at runtime rather than raw static markup
  const directEmail = useMemo(
    () => `${CONTACT_PARTS.emailUser}@${CONTACT_PARTS.emailDomain}`,
    []
  );
  const directPhone = useMemo(
    () => CONTACT_PARTS.phoneSegments.join(" "),
    []
  );
  const maskedPhone = useMemo(
    () =>
      `${CONTACT_PARTS.phoneSegments[0]} ${CONTACT_PARTS.phoneSegments[1]} ${CONTACT_PARTS.phoneSegments[2]} •• •• ${CONTACT_PARTS.phoneSegments[5]}`,
    []
  );

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) window.clearTimeout(announceTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let cancelled = false;
    const timeout = window.setTimeout(() => {
      if (!cancelled) setDelivery((current) => (current === "unknown" ? "unavailable" : current));
    }, 4000);

    fetch("/api/contact", {
      headers: { accept: "application/json" },
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("unavailable");
        const data = await response.json();
        if (cancelled) return;
        setDelivery(data.configured ? "ready" : "unavailable");
      })
      .catch((error) => {
        if (cancelled || error?.name === "AbortError") return;
        setDelivery("unavailable");
      });

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  const announce = (text, delay = 0) => {
    if (announceTimerRef.current) window.clearTimeout(announceTimerRef.current);
    setAnnouncement("");
    announceTimerRef.current = window.setTimeout(() => {
      setAnnouncement(text);
    }, delay);
  };

  const handleCopy = async (key, value, label) => {
    try {
      await copyText(value);
      setCopiedKey(key);
      announce(`${label} copied to clipboard.`);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2400);
    } catch {
      announce(`Unable to copy ${label}. Please copy manually.`);
    }
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (status.type) setStatus({ type: null, text: "" });

    // Clear existing errors immediately on input once valid
    if (errors[field]) {
      const nextErr = validateField(field, value);
      if (!nextErr) {
        setErrors((prev) => ({ ...prev, [field]: "" }));
      }
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const fieldError = validateField(field, form[field]);
    setErrors((prev) => ({ ...prev, [field]: fieldError }));
    if (fieldError) {
      // Delay announcement slightly so it does not collide with next-field focus announcement
      announce(`${field}: ${fieldError}`, 450);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Silently ignore honeypot bot submissions
    if (form.company.trim()) {
      setStatus({
        type: "success",
        text: "Message sent. Thank you for reaching out.",
      });
      return;
    }

    const nextErrors = {
      name: validateField("name", form.name),
      email: validateField("email", form.email),
      message: validateField("message", form.message),
    };

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    const firstInvalidField = ["name", "email", "message"].find(
      (key) => nextErrors[key]
    );
    if (firstInvalidField) {
      const refs = { name: nameRef, email: emailRef, message: messageRef };
      refs[firstInvalidField].current?.focus();
      return;
    }

    if (delivery !== "ready") {
      setDelivery("unavailable");
      return;
    }

    setIsSending(true);
    setStatus({ type: null, text: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          accept: "application/json",
          "content-type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: form.message,
          company: form.company,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (response.status === 503 || data.configured === false) {
        setDelivery("unavailable");
        return;
      }

      if (!response.ok) {
        setStatus({
          type: "error",
          text:
            data.error ||
            "Delivery failed right now. Please copy my email address on the left and send your message directly.",
        });
        return;
      }

      setForm({ name: "", email: "", message: "", company: "" });
      setTouched({});
      setErrors({});
      setStatus({
        type: "success",
        text: "Message delivered. I will reply as soon as possible.",
      });
    } catch {
      setStatus({
        type: "error",
        text: "Delivery failed right now. Please copy my email address on the left and send your message directly.",
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 sm:px-6">
        {/* Single centralized polite live region */}
        <div aria-live="polite" className="visually-hidden">
          {announcement}
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs text-ink-muted">
            <span className="text-accent">05</span> / Contact
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-ink-primary sm:text-3xl">
            Open to PFA internship opportunities in Morocco.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
            Looking for a PFA internship across Software Engineering, Backend,
            and DevOps / Platform teams.{" "}
            {delivery === "ready"
              ? "Reach out via the protected direct channels below or send a message through the form."
              : "Reach out via the protected direct channels below."}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          {/* Protected direct channels with copy-to-clipboard */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-4"
          >
            <div className="divide-y divide-hairline overflow-hidden rounded-xl border border-hairline bg-surface">
              {/* Email row */}
              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                  <Mail aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                  <span>Direct Email</span>
                </div>
                <p className="mt-1.5 break-all font-mono text-sm text-ink-primary">
                  {directEmail}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy("email", directEmail, "Email address")}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-hairline-strong bg-canvas px-3 py-1.5 text-xs font-medium text-ink-primary transition-colors hover:border-accent/60 hover:bg-surface-raised"
                  >
                    {copiedKey === "email" ? (
                      <>
                        <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="h-3.5 w-3.5 text-ink-secondary" />
                        <span>Copy email</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      window.location.href = `mailto:${directEmail}`;
                    }}
                    className="group inline-flex min-h-[36px] items-center gap-1 rounded-md border border-hairline bg-transparent px-3 py-1.5 text-xs text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink-primary"
                  >
                    <span>Open mail app</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="arrow-shift arrow-shift-ne h-3.5 w-3.5"
                    />
                  </button>
                </div>
              </div>

              {/* Protected Phone row */}
              <div className="p-4 sm:p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                  <Phone aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                  <span>Phone (Protected)</span>
                </div>
                <p className="mt-1.5 font-mono text-sm tabular-nums text-ink-primary">
                  {phoneRevealed ? directPhone : maskedPhone}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy("phone", directPhone, "Phone number")}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-hairline-strong bg-canvas px-3 py-1.5 text-xs font-medium text-ink-primary transition-colors hover:border-accent/60 hover:bg-surface-raised"
                  >
                    {copiedKey === "phone" ? (
                      <>
                        <Check aria-hidden="true" className="h-3.5 w-3.5 text-emerald-400" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy aria-hidden="true" className="h-3.5 w-3.5 text-ink-secondary" />
                        <span>Copy phone</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    aria-pressed={phoneRevealed}
                    onClick={() => setPhoneRevealed((prev) => !prev)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-hairline bg-transparent px-3 py-1.5 text-xs text-ink-secondary transition-colors hover:border-hairline-strong hover:text-ink-primary"
                  >
                    {phoneRevealed ? (
                      <>
                        <EyeOff aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>Mask</span>
                      </>
                    ) : (
                      <>
                        <Eye aria-hidden="true" className="h-3.5 w-3.5" />
                        <span>Reveal</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Location row */}
              <div className="flex items-center justify-between gap-4 p-4 sm:p-5">
                <div>
                  <div className="flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                    <span>Location</span>
                  </div>
                  <p className="mt-1 text-sm text-ink-primary">
                    {SITE_META.location}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-ink-muted">
                  UTC+1
                </span>
              </div>
            </div>

            {/* External profiles */}
            <div className="grid grid-cols-2 gap-3">
              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[48px] items-center justify-between rounded-xl border border-hairline bg-surface px-4 py-3 text-sm text-ink-primary transition-colors hover:border-hairline-strong hover:bg-surface-raised"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Github aria-hidden="true" className="h-4 w-4 text-ink-secondary" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="arrow-shift arrow-shift-ne h-4 w-4 text-ink-muted group-hover:text-ink-primary"
                />
              </a>

              <a
                href={SITE_META.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[48px] items-center justify-between rounded-xl border border-hairline bg-surface px-4 py-3 text-sm text-ink-primary transition-colors hover:border-hairline-strong hover:bg-surface-raised"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Linkedin aria-hidden="true" className="h-4 w-4 text-ink-secondary" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="arrow-shift arrow-shift-ne h-4 w-4 text-ink-muted group-hover:text-ink-primary"
                />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{
              duration: 0.5,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-xl border border-hairline bg-surface p-6"
            aria-busy={delivery === "unknown"}
          >
          {delivery === "ready" ? (
          <form
            noValidate
            onSubmit={handleSubmit}
            aria-label="Send a message to Ayoub Kaddioui"
          >
            {/* Anti-spam honeypot hidden from assistive tech and focus */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="contact-company">Company</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.company}
                onChange={(e) => handleChange("company", e.target.value)}
              />
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-xs text-ink-secondary"
                >
                  Name <span aria-hidden="true" className="text-accent">*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  enterKeyHint="next"
                  placeholder="Your full name"
                  value={form.name}
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  onChange={(e) => handleChange("name", e.target.value)}
                  onBlur={() => handleBlur("name")}
                  className={`field-input ${
                    touched.name && errors.name ? "user-invalid-fallback" : ""
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-xs text-ink-secondary"
                >
                  Email <span aria-hidden="true" className="text-accent">*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  placeholder="you@company.com"
                  value={form.email}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  onChange={(e) => handleChange("email", e.target.value)}
                  onBlur={() => handleBlur("email")}
                  className={`field-input ${
                    touched.email && errors.email ? "user-invalid-fallback" : ""
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs text-ink-secondary"
                >
                  Message <span aria-hidden="true" className="text-accent">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Share details about the internship, team, or engineering problem..."
                  value={form.message}
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  onChange={(e) => handleChange("message", e.target.value)}
                  onBlur={() => handleBlur("message")}
                  className={`field-input min-h-[132px] resize-y ${
                    touched.message && errors.message ? "user-invalid-fallback" : ""
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400"
                  >
                    <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>
            </div>

            {status.type && (
              <div
                role={status.type === "error" ? "alert" : "status"}
                className={`mt-5 flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-xs leading-relaxed ${
                  status.type === "success"
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                    : "border-red-500/40 bg-red-500/10 text-red-200"
                }`}
              >
                {status.type === "success" ? (
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  />
                ) : (
                  <AlertCircle
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0 text-red-400"
                  />
                )}
                <span>{status.text}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center rounded-md bg-ink-primary px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSending ? "Sending message..." : "Send message"}
            </button>
          </form>
          ) : (
            <div>
              <p className="font-mono text-xs text-accent">Direct email</p>
              <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink-primary">
                {delivery === "unknown"
                  ? "Checking message delivery…"
                  : "Send a message from your mail app."}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                {delivery === "unknown"
                  ? "One moment while this page checks whether the contact form can deliver email."
                  : "The on-site form stays closed until email delivery is configured for this deployment. Copy the address on the left, or open a draft addressed to me."}
              </p>
              {delivery === "unavailable" && (
                <a
                  href={`mailto:${directEmail}?subject=${encodeURIComponent("PFA internship — portfolio inquiry")}`}
                  className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-ink-primary px-4 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-white"
                >
                  <Mail aria-hidden="true" className="h-4 w-4" />
                  <span>Open mail app</span>
                </a>
              )}
            </div>
          )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
