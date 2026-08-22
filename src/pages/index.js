// Home page — composes PageShell + the 8 home sections defined in src/components/home.
// Each section is its own file per dev_rules.md (separation of concerns).

import Head from "next/head";
import PageShell from "../components/layout/PageShell";
import Hero from "../components/home/Hero";
import WhatIBuild from "../components/home/WhatIBuild";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Capabilities from "../components/home/Capabilities";
import HowIBuild from "../components/home/HowIBuild";
import Exploring from "../components/home/Exploring";
import Writing from "../components/home/Writing";
import FinalCTA from "../components/home/FinalCTA";

export default function Home() {
  return (
    <>
      <Head>
        <title>Akinola Victor — AI Engineer</title>
        <meta
          name="description"
          content="AI engineer building intelligent applications, RAG systems, agents, and AI-powered developer tools."
        />
        <meta property="og:title" content="Akinola Victor — AI Engineer" />
        <meta
          property="og:description"
          content="I build intelligent applications and AI-powered workflows that turn complex ideas into useful products."
        />
        <meta property="og:type" content="website" />
      </Head>

      <PageShell>
        <Hero />
        <WhatIBuild />
        <FeaturedProjects />
        <Capabilities />
        <HowIBuild />
        <Exploring />
        <Writing />
        <FinalCTA />
      </PageShell>
    </>
  );
}
