// AboutHero — section 01 / IDENTITY.
// Eyebrow with pulsing accent dot, oversized display headline, lead paragraph,
// and a mono meta block on the right that mirrors the Home hero's terminal motif.

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Container from "../primitives/Container";
import { HERO_META } from "../../data/about";

export default function AboutHero() {
  const titleRef = useRef(null);
  const metaRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll("[data-word]");
        gsap.from(words, {
          y: 28,
          autoAlpha: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.08,
        });
      }
      if (metaRef.current) {
        gsap.from(metaRef.current.querySelectorAll("[data-meta-line]"), {
          x: -6,
          autoAlpha: 0,
          duration: 0.4,
          ease: "power2.out",
          stagger: 0.07,
          delay: 0.5,
        });
      }
    });
    return () => ctx.revert();
  }, []);

  const title = "The engineer behind the systems.";

  return (
    <section
      id="about-hero"
      aria-labelledby="about-hero-title"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <Container className="relative pt-16 pb-20 w7:pt-24 w9:pt-28 w9:pb-28">
        <div className="grid grid-cols-1 w9:grid-cols-12 gap-10 w9:gap-12 items-start">
          {/* Left — copy */}
          <div className="w9:col-span-7 flex flex-col gap-7">
            <p className="mono flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
              <span className="relative inline-flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-[var(--accent)] accent-pulse" />
                <span className="absolute inset-0 rounded-full bg-[var(--accent)]" />
              </span>
              About
              <span className="text-[var(--text-muted)]/50">/</span>
              <span className="text-[var(--text-muted)]/80">the engineer</span>
            </p>

            <h1
              id="about-hero-title"
              ref={titleRef}
              className="overpass font-semibold tracking-[-0.02em] leading-[1.02] text-[clamp(2.5rem,6.5vw,5rem)]"
            >
              {title.split(" ").map((w, i) => (
                <span key={i} data-word className="inline-block whitespace-pre">
                  {w}{" "}
                </span>
              ))}
            </h1>

            <p className="max-w-[58ch] text-[17px] w8:text-[18px] leading-[1.65] text-[var(--text-muted)]">
              I am Akinola Victor, an <span className="text-[var(--text-primary)]">AI Engineer</span> focused on building
              intelligent applications and{" "}
              <span className="text-[var(--text-primary)]">AI-powered workflows</span> that turn complex ideas into
              useful products.
            </p>
          </div>

          {/* Right — portrait + mono meta terminal */}
          <div className="w9:col-span-5 flex flex-col gap-5 w9:pt-12">
            {/* Portrait — square crop, ~220px on desktop, ~200px below w9.
                Subtle accent ring on hover ties it to the rest of the site. */}
            <div className="relative aspect-square w-[200px] w9:w-[220px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] ring-1 ring-[var(--accent)]/0 transition-all duration-300 hover:ring-[var(--accent)]/40">
              <img
                src="/me.jpg"
                alt="Portrait of Akinola Victor"
                width={440}
                height={440}
                loading="eager"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>

            <div
              ref={metaRef}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-4"
            >
              <p className="mono mb-3 text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)]/80">
                ~/workspace/ai-engineering
              </p>
              <ul className="flex flex-col gap-1.5">
                {HERO_META.map((l, i) => (
                  <li
                    key={i}
                    data-meta-line
                    className="mono text-[12.5px] text-[var(--text-muted)]"
                  >
                    <span className="mr-2 text-[var(--accent)]">{l.prompt}</span>
                    {l.text}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
