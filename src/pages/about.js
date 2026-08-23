// About page — composes PageShell + the 9 About sections defined in src/components/about.
// Each section is its own file per dev_rules.md (separation of concerns).

import Head from "next/head";
import PageShell from "../components/layout/PageShell";
import AboutHero from "../components/about/AboutHero";
import Journey from "../components/about/Journey";
import Philosophy from "../components/about/Philosophy";
import Beliefs from "../components/about/Beliefs";
import Strengths from "../components/about/Strengths";
import Learning from "../components/about/Learning";
import Timeline from "../components/about/Timeline";
import Resume from "../components/about/Resume";
import Social from "../components/about/Social";

export default function About() {
  return (
    <>
      <Head>
        <title>About — Akinola Victor · AI Engineer</title>
        <meta
          name="description"
          content="Akinola Victor is an AI Engineer focused on building intelligent applications, RAG systems, and agentic workflows."
        />
        <meta property="og:title" content="About — Akinola Victor" />
        <meta
          property="og:description"
          content="The engineer behind the systems — frontend, full-stack, and now AI engineering."
        />
        <meta property="og:type" content="profile" />
      </Head>

      <PageShell>
        <AboutHero />
        <Journey />
        <Philosophy />
        <Beliefs />
        <Strengths />
        <Learning />
        <Timeline />
        <Resume />
        <Social />
      </PageShell>
    </>
  );
}
