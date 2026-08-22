// ProjectsHero — page header for /projects.
// Mirrors the home Hero rhythm: pulsing-dot eyebrow, mono category line, big display title,
// subtitle, then filter pills below. The filter state is owned by the parent (ProjectsFilter
// is a controlled component receiving { active, onChange, counts }).

import Container from "../primitives/Container";
import { CATEGORIES } from "../../data/projects";

export default function ProjectsHero({ active, onChange, counts }) {
  return (
    <section
      aria-labelledby="projects-title"
      className="relative overflow-hidden border-b border-[var(--border-subtle)]"
    >
      <Container className="relative pt-16 pb-10 w7:pt-24 w9:pt-28 w9:pb-14">
        <div className="flex flex-col gap-8">
          <p className="mono flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[var(--text-muted)]">
            <span className="relative inline-flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-[var(--accent)] accent-pulse" />
              <span className="absolute inset-0 rounded-full bg-[var(--accent)]" />
            </span>
            Work
            <span className="text-[var(--text-muted)]/50">/</span>
            <span className="text-[var(--text-muted)]/80">2024—26</span>
          </p>

          <div className="flex flex-col gap-4 w9:flex-row w9:items-end w9:justify-between">
            <h1
              id="projects-title"
              className="overpass font-semibold tracking-[-0.02em] leading-[1.02] text-[clamp(2.75rem,7vw,5.5rem)]"
            >
              Projects.
            </h1>
            <p className="mono max-w-[58ch] text-[12px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              {counts?.total ?? 0} entries · {CATEGORIES.length - 1} categories
            </p>
          </div>

          <p className="max-w-[60ch] text-[17px] w8:text-[18px] leading-[1.65] text-[var(--text-muted)]">
            A collection of AI systems, experiments and developer tools. Some shipped, some still on the bench.
          </p>

          {/* Filter pills */}
          <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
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
                      isActive ? "bg-[var(--accent-fg)]/15 text-[var(--accent-fg)]" : "bg-[var(--bg-elevated)] text-[var(--text-muted)]",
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
