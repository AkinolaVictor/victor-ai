// LabHero — page header for /lab.
// Mirrors ProjectsHero: pulsing-dot eyebrow, mono category ribbon, big display title,
// subtitle, then filter pills below. Filter state is owned by the parent
// (/lab page passes { active, onChange, counts, statusCounts }).
//
// Tone differs from /projects: eyebrow reads "LAB ONLINE", title is "Victor's AI Lab.",
// subtitle leans into the playground metaphor. The mono ribbon
// (EXPERIMENTS · RESEARCH · LEARNING · PROTOTYPES) gives the page its
// notebook rhythm.

import Container from "../primitives/Container";
import { CATEGORIES } from "../../data/experiments";

export default function LabHero({ active, onChange, counts, statusCounts, total }) {
  return (
    <section
      aria-labelledby="lab-title"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <Container className="relative pt-16 pb-10 w7:pt-24 w9:pt-28 w9:pb-14">
        <div className="flex flex-col gap-8">
          <p className="mono flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-[var(--accent)] accent-pulse" />
              <span className="absolute inset-0 rounded-full bg-[var(--accent)]" />
            </span>
            Lab online
            <span className="text-[var(--text-muted)]/50">·</span>
            <span className="text-[var(--text-muted)]/80">~/experiments</span>
          </p>

          <div className="flex flex-col gap-4 w9:flex-row w9:items-end w9:justify-between">
            <h1
              id="lab-title"
              className="overpass font-semibold tracking-[-0.02em] leading-[1.02] text-[clamp(2.75rem,7vw,5.5rem)]"
            >
              Victor&apos;s AI <span className="text-[var(--accent)]">Lab.</span>
            </h1>
            <p className="mono max-w-[58ch] text-[12px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              {total ?? counts?.total ?? 0} specimens
              <span className="mx-2 text-[var(--text-muted)]/50">·</span>
              {CATEGORIES.length - 1} categories
            </p>
          </div>

          <p className="max-w-[60ch] text-[17px] w8:text-[18px] leading-[1.65] text-[var(--text-muted)]">
            An experimental playground for exploring AI systems, testing ideas, and learning through
            building. Not polished — on purpose.
          </p>

          {/* Mono category ribbon */}
          <p className="mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]/80">
            <span className="text-[var(--accent)]">EXPERIMENTS</span>
            <span className="text-[var(--text-muted)]/40">·</span>
            <span>RESEARCH</span>
            <span className="text-[var(--text-muted)]/40">·</span>
            <span>LEARNING</span>
            <span className="text-[var(--text-muted)]/40">·</span>
            <span>PROTOTYPES</span>
          </p>

          {/* Status counters */}
          {statusCounts && (
            <ul className="grid grid-cols-2 w6:grid-cols-4 gap-2">
              {Object.entries(statusCounts).map(([key, n]) => (
                <li
                  key={key}
                  className="mono flex items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-[11px] uppercase tracking-[0.18em] text-[var(--text-muted)]"
                >
                  <span className="flex items-center gap-2">
                    <StatusDot status={key} />
                    {key}
                  </span>
                  <span className="text-[var(--text-primary)]">{n}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Filter pills */}
          <div role="tablist" aria-label="Filter experiments by category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const isActive = active === c.key;
              const count = counts?.byCategory?.[c.key] ?? 0;
              return (
                <button
                  key={c.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onChange?.(c.key)}
                  className={[
                    "mono inline-flex items-center gap-2 rounded-full border px-3 py-1.5",
                    "text-[11px] uppercase tracking-[0.18em] transition-colors duration-200",
                    isActive
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                      : "border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--text-muted)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {c.label}
                  <span
                    className={[
                      "rounded-full px-1.5 text-[10px]",
                      isActive
                        ? "bg-[var(--accent-fg)]/15 text-[var(--accent-fg)]"
                        : "bg-[var(--bg-elevated)] text-[var(--text-muted)]",
                    ].join(" ")}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

function StatusDot({ status }) {
  const map = {
    exploring: "bg-[var(--accent)]",
    successful: "bg-emerald-400",
    failed: "bg-rose-400",
    iterating: "bg-amber-400",
  };
  return <span className={`inline-block h-1.5 w-1.5 rounded-full ${map[status] ?? "bg-[var(--text-muted)]"}`} />;
}
