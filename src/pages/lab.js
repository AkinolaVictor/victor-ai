// /lab — Victor's AI Lab. An experimental playground for exploring AI
// systems, testing ideas, and learning through building.
//
// Composes PageShell + LabHero + FeaturedExperiment + ExperimentGrid + LabManifesto.
// Filter state (category) lives here; ExperimentGrid re-derives the visible list.

import Head from "next/head";
import { useMemo, useState } from "react";
import PageShell from "../components/layout/PageShell";
import LabHero from "../components/lab/LabHero";
import FeaturedExperiment from "../components/lab/FeaturedExperiment";
import ExperimentGrid from "../components/lab/ExperimentGrid";
import LabManifesto from "../components/lab/LabManifesto";
import {
  CATEGORIES,
  EXPERIMENTS,
  STATUS_LABELS,
  getFeaturedExperiment,
  listExperimentsByCategory,
} from "../data/experiments";

export default function LabPage() {
  const [active, setActive] = useState("all");

  const counts = useMemo(() => {
    const byCategory = { all: EXPERIMENTS.length };
    for (const c of CATEGORIES) {
      if (c.key === "all") continue;
      byCategory[c.key] = EXPERIMENTS.filter((e) => e.category === c.key).length;
    }
    return { total: EXPERIMENTS.length, byCategory };
  }, []);

  const statusCounts = useMemo(() => {
    const out = {};
    for (const key of Object.keys(STATUS_LABELS)) {
      out[key] = EXPERIMENTS.filter((e) => e.status === key).length;
    }
    return out;
  }, []);

  // Featured specimen is excluded from the filterable grid so the page
  // always shows the same headline experiment and a clean chronological
  // list below it.
  const featured = useMemo(() => getFeaturedExperiment(), []);
  const filtered = useMemo(
    () => listExperimentsByCategory(active).filter((e) => e.id !== featured.id),
    [active, featured.id],
  );

  return (
    <>
      <Head>
        <title>Lab — Akinola Victor</title>
        <meta
          name="description"
          content="An experimental playground for exploring AI systems, testing ideas, and learning through building."
        />
      </Head>

      <PageShell>
        <LabHero
          active={active}
          onChange={setActive}
          counts={counts}
          statusCounts={statusCounts}
        />

        <FeaturedExperiment experiment={featured} />

        <ExperimentGrid experiments={filtered} />

        <LabManifesto />
      </PageShell>
    </>
  );
}
