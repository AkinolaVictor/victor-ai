// ContactDetails — left column of the contact band.
// Eyebrow, headline, lead paragraph, email card with copy-to-clipboard, socials.
// Returns just its column contents — ContactLayout owns the section grid.

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { EMAIL, EMAIL_LABEL, RESPONSE_WINDOW, SOCIALS } from "../../data/contact";

export default function ContactDetails() {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

  // Reset the "Copied!" pill after a short window so it doesn't linger.
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(t);
  }, [copied]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.from(ref.current.querySelectorAll("[data-reveal]"), {
        y: 14,
        autoAlpha: 0,
        duration: 0.55,
        ease: "power2.out",
        stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      });
    });
    return () => ctx.revert();
  }, []);

  // Copy email to clipboard. Uses navigator.clipboard when available and
  // falls back to a hidden textarea + execCommand for older browsers / iframes.
  async function copyEmail() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const ta = document.createElement("textarea");
        ta.value = EMAIL;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
    } catch {
      // Silent fail — user can still long-press to copy the visible text.
    }
  }

  return (
    <div ref={ref} className="w9:col-span-5 flex flex-col gap-7">
      <p
        data-reveal
        className="mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent)]"
      >
        Start a conversation
      </p>

      <h2
        id="contact-details-title"
        data-reveal
        className="overpass font-semibold tracking-[-0.02em] leading-[1.05] text-[clamp(1.75rem,3.5vw,2.75rem)]"
      >
        Bring the interesting problem.
      </h2>

      <p
        data-reveal
        className="max-w-[44ch] text-[15px] leading-[1.7] text-[var(--text-muted)]"
      >
        I am open to thoughtful collaborations, product conversations, and opportunities to
        build useful AI systems.
      </p>

      {/* Email card with copy */}
      <button
        type="button"
        data-reveal
        onClick={copyEmail}
        aria-label={`Copy ${EMAIL_LABEL.toLowerCase()} ${EMAIL} to clipboard`}
        className="group relative flex items-center justify-between gap-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4 text-left transition-colors hover:border-[var(--text-muted)] focus-visible:border-[var(--accent)]"
      >
        <span className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-muted)] group-hover:text-[var(--accent)]"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </span>
          <span className="flex flex-col">
            <span className="mono text-[10px] uppercase tracking-[0.22em] text-[var(--accent)]">
              {EMAIL_LABEL}
            </span>
            <span className="overpass text-[16px] font-semibold tracking-tight text-[var(--text-primary)]">
              {EMAIL}
            </span>
          </span>
        </span>

        <span className="flex items-center gap-2 text-[var(--text-muted)] group-hover:text-[var(--text-primary)]">
          <span aria-live="polite" className="mono text-[10px] uppercase tracking-[0.22em]">
            {copied ? "Copied" : "Copy"}
          </span>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
          >
            {copied ? (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-[var(--accent)]"
              >
                <path d="m5 12 5 5L20 7" />
              </svg>
            ) : (
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15V5a2 2 0 0 1 2-2h10" />
              </svg>
            )}
          </span>
        </span>
      </button>

      <p
        data-reveal
        className="mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]/70"
      >
        {RESPONSE_WINDOW}
      </p>

      {/* Socials */}
      <ul data-reveal className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2">
        {SOCIALS.map((s) => (
          <li key={s.label}>
            <a
              href={s.href}
              aria-label={s.label}
              target="_blank"
              rel="noreferrer noopener"
              className="mono group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.2em] text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              <span className="text-[var(--text-muted)] group-hover:text-[var(--accent)]">
                {s.icon}
              </span>
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
