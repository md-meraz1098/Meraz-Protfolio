"use client";

import { CheckCircle2, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import Reveal from "./Reveal";

const EMAIL = "amimeraz1098@gmail.com";
const PHONE_DISPLAY = "+880 1309-432441";
const WHATSAPP_LINK = "https://wa.me/8801309432441";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  return (
    <section id="contact" className="py-28 sm:py-36 border-t border-border">
      <div className="section-container">
        <Reveal>
          <h2 className="text-sm font-medium uppercase tracking-[0.2em] text-accent">
            Contact
          </h2>
          <p className="mt-4 max-w-2xl text-2xl sm:text-3xl font-medium text-foreground">
            Have a project in mind? Let&apos;s build something premium
            together.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          <Reveal delay={0.1}>
            <div className="space-y-4">
              <a
                href={`mailto:${EMAIL}`}
                className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50 hover:bg-surface-2"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <Mail size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">Email</span>
                  <span className="block break-words font-medium">{EMAIL}</span>
                </span>
              </a>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent/50 hover:bg-surface-2"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                  <MessageCircle size={18} />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs text-muted">
                    Phone / WhatsApp
                  </span>
                  <span className="block break-words font-medium">{PHONE_DISPLAY}</span>
                </span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="mb-1.5 block text-xs text-muted" htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  disabled={status === "loading"}
                  className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-accent disabled:opacity-60"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-muted" htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  disabled={status === "loading"}
                  className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-accent disabled:opacity-60"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs text-muted" htmlFor="message">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  disabled={status === "loading"}
                  className="w-full resize-none rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none transition-colors focus:border-accent disabled:opacity-60"
                />
              </div>
              <button
                type="submit"
                disabled={status === "loading"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
              >
                {status === "loading" ? (
                  <>
                    Sending...
                    <Loader2 size={15} className="animate-spin" />
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={15} />
                  </>
                )}
              </button>

              {status === "success" && (
                <p className="flex items-center gap-2 text-sm text-accent">
                  <CheckCircle2 size={16} />
                  Thanks! Your message has been sent — I&apos;ll get back to
                  you soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-400">{errorMessage}</p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
