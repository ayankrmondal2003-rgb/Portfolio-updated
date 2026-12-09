import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { Button } from "./Button";

/**
 * Sends through Web3Forms when VITE_WEB3FORMS_KEY is set (free key from web3forms.com,
 * safe to expose in the browser). Without a key it opens a pre-filled Gmail draft instead.
 */
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

type Status = { kind: "idle" | "sending" | "ok" | "error"; message?: string };

export function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("botcheck")) return;

    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const reason = String(data.get("reason") ?? "");
    const message = String(data.get("message") ?? "").trim();
    const subject = `${reason} — message from ${name}`;

    if (!ACCESS_KEY) {
      const body = `${message}\n\n— ${name} (${from})`;
      const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus({ kind: "ok", message: "Your email app opened with the message ready to send." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject,
          from_name: name,
          name,
          email: from,
          reason,
          message,
        }),
      });
      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) throw new Error(result.message || "Send failed");
      form.reset();
      setStatus({ kind: "ok", message: "Thanks! Your message was sent. I’ll reply within a day." });
    } catch {
      setStatus({
        kind: "error",
        message: `Sorry, the message could not be sent. Please email me directly at ${email}.`,
      });
    }
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} aria-label="Contact form">
      <div className="contact-form-row">
        <label>
          Your name
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Your email
          <input name="email" type="email" autoComplete="email" required maxLength={150} />
        </label>
      </div>
      <label>
        What is it about?
        <select name="reason" defaultValue="Internship opportunity">
          <option>Internship opportunity</option>
          <option>Freelance project</option>
          <option>Hackathon or collaboration</option>
          <option>Something else</option>
        </select>
      </label>
      <label>
        Message
        <textarea name="message" required maxLength={4000} />
      </label>
      <label className="hp-field" aria-hidden="true">
        Leave this empty
        <input name="botcheck" tabIndex={-1} autoComplete="off" />
      </label>
      <Button type="submit" disabled={status.kind === "sending"}>
        <Send size={16} aria-hidden="true" />
        {status.kind === "sending" ? "Sending…" : "Send message"}
      </Button>
      {!ACCESS_KEY && (
        <p className="form-hint">This opens your email with the message filled in.</p>
      )}
      <p
        className={`form-status ${status.kind === "error" ? "is-error" : status.kind === "ok" ? "is-ok" : ""}`}
        role="status"
        aria-live="polite"
      >
        {status.message}
      </p>
    </form>
  );
}
