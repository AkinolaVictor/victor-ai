// /projects — listing page. Single-column editorial layout with filter pills.

import Head from "next/head";
import { useMemo, useState } from "react";
import PageShell from "../../components/layout/PageShell";
import Container from "../../components/primitives/Container";
import ProjectsHero from "../../components/projects/ProjectsHero";
import ProjectListItem from "../../components/projects/ProjectListItem";
import ProjectsBio from "../../components/projects/ProjectsBio";
import { CATEGORIES, PROJECTS, listProjectsByCategory } from "../../data/projects";

export default function ProjectsPage() {
  const [active, setActive] = useState("all");

  const counts = useMemo(() => {
    const byCategory = { all: PROJECTS.length };
    for (const c of CATEGORIES) {
      if (c.key === "all") continue;
      byCategory[c.key] = PROJECTS.filter((p) => p.categories.includes(c.key)).length;
    }
    return { total: PROJECTS.length, byCategory };
  }, []);

  const filtered = useMemo(() => listProjectsByCategory(active), [active]);

  return (
    <>
      <Head>
        <title>Projects — Akinola Victor</title>
        <meta
          name="description"
          content="A collection of AI systems, experiments and developer tools by Akinola Victor."
        />
      </Head>

      <PageShell>
        <ProjectsHero active={active} onChange={setActive} counts={counts} />

        <section aria-label="Project list" className="border-b border-[var(--border-subtle)]">
          <Container>
            {filtered.length === 0 ? (
              <div className="py-16 text-center">
                <p className="mono text-[12px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Nothing in this category yet — try another.
                </p>
              </div>
            ) : (
              <ul className="flex flex-col">
                {filtered.map((p, i) => (
                  <li key={p.slug}>
                    <ProjectListItem project={p} index={i} />
                  </li>
                ))}
              </ul>
            )}
            <div className="hairline mt-2" />
          </Container>
        </section>

        <ProjectsBio />
      </PageShell>
    </>
  );
}
