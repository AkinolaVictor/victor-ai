// Article dataset — used by the home page (3 cards) and /writing (filterable
// editorial list + FeaturedArticle). Each entry is a self-contained record so
// the future /writing/[slug] detail page can render entirely from this.
//
// Field semantics:
//   slug         url-safe id
//   issue        display index (ISSUE-NNN) shown on cards — chronological, not decorative
//   title        display title
//   excerpt      1–2 sentence summary (used on listing cards)
//   category     filter bucket (matches CATEGORIES)
//   date         ISO publication date (used to sort newest → oldest)
//   readTime     "X min" label
//   tags[]       technology / topic tags
//   lede         first paragraph — rendered as the drop-cap lede on the
//                featured article. Distinct from `excerpt`.
//   pullQuote    mid-article quote rendered as an editorial pull-out
//   featured     true → show as the large FeaturedArticle block

export const CATEGORIES = [
  { key: "all",                label: "All" },
  { key: "ai-engineering",     label: "AI Engineering" },
  { key: "ai-development",     label: "AI + Development" },
  { key: "experiments",        label: "Technical Experiments" },
];

export const ARTICLES = [
  {
    slug: "designing-agent-loops-that-dont-spiral",
    issue: "014",
    title: "Designing agent loops that don't spiral",
    excerpt:
      "Why most agent failures are loop failures — and the three small fixes that kept my last multi-agent system out of an infinite tool-call tail.",
    category: "ai-engineering",
    date: "2026-08-12",
    readTime: "6 min",
    tags: ["Agents", "Reliability"],
    lede:
      "Most agent failures don't look like failures for a long time. The first ten iterations of a multi-step agent look confident, then look slightly less confident, then quietly stop making progress — and only the step-limit error makes the spiral visible. By the time you notice, the model has spent the budget doing the same search five times.",
    pullQuote:
      "Activity is not progress. The cheapest way to break an agent loop is to force it to ask, every step, whether anything has actually changed.",
    featured: true,
  },
  {
    slug: "rag-is-not-a-product-retrieval-is",
    issue: "013",
    title: "RAG is not a product, retrieval is",
    excerpt:
      "A useful framing for any team building knowledge-aware AI: stop selling RAG and start selling retrieval you can debug.",
    category: "ai-engineering",
    date: "2026-07-28",
    readTime: "8 min",
    tags: ["RAG", "Architecture"],
    lede:
      "The fastest way to ship a bad RAG system is to treat retrieval as a black box the LLM politely papers over. The fastest way to ship a great one is to admit that retrieval is the product, and everything else is rendering.",
    pullQuote:
      "If you can't open a retrieval trace and explain why a chunk was returned, you don't have a RAG system. You have a guessing machine with citations.",
    featured: false,
  },
  {
    slug: "evaluating-llm-apps-when-ground-truth-wont-sit-still",
    issue: "012",
    title: "Evaluating LLM apps when the ground truth won't sit still",
    excerpt:
      "A practical rubric for shipping LLM features into domains where the answer changes weekly — and how to keep eval honest.",
    category: "ai-engineering",
    date: "2026-07-09",
    readTime: "7 min",
    tags: ["Evaluation", "LLMOps"],
    lede:
      "In most of the domains I work in, the ground truth mutates under you. Models get upgraded, policies change, products pivot. A rubric that was correct six weeks ago is now confidently wrong. If your eval harness can't keep up, it will lie to you in increasingly plausible ways.",
    pullQuote:
      "An eval suite you trust because it was right last month is a liability the moment the world moves on.",
    featured: false,
  },
  {
    slug: "how-i-use-claude-code-in-development",
    issue: "011",
    title: "How I use Claude Code in development",
    excerpt:
      "A working session from a recent feature build — what I delegated, what I held onto, and where the tool genuinely changed how I work.",
    category: "ai-development",
    date: "2026-06-21",
    readTime: "9 min",
    tags: ["Workflow", "Tooling"],
    lede:
      "I've been using Claude Code as a daily driver for about six months. The honest summary: it has changed the shape of my work, not the volume. I write fewer boilerplate lines and I think about architecture more, because the boring parts are off my hands.",
    pullQuote:
      "The best use of an AI coding tool isn't to write more code. It's to keep the cognitive cost of context-switching low enough that you actually finish things.",
    featured: false,
  },
  {
    slug: "building-an-ai-native-development-workflow",
    issue: "010",
    title: "Building an AI-native development workflow",
    excerpt:
      "What it actually looks like to put AI tooling at the centre of a personal workflow — and the small rituals that make it stick.",
    category: "ai-development",
    date: "2026-06-04",
    readTime: "10 min",
    tags: ["Workflow", "Productivity"],
    lede:
      "There is a difference between using AI tools and having an AI-native workflow. The first is something you do; the second is something you've designed around. The second one is what you want, and it takes a few small choices to get there.",
    pullQuote:
      "An AI-native workflow isn't a tool list. It's a set of decisions about what you keep for yourself and what you hand off, made deliberately.",
    featured: false,
  },
  {
    slug: "using-local-llms-for-coding",
    issue: "009",
    title: "Using local LLMs for coding",
    excerpt:
      "Where a 7B model genuinely helps in a coding session — and the three places it absolutely doesn't.",
    category: "ai-development",
    date: "2026-05-22",
    readTime: "8 min",
    tags: ["Local LLM", "Workflow"],
    lede:
      "A local 7B model running on a laptop will not replace your IDE's autocomplete. But used at the right altitude — small refactors, terse summaries, that kind of thing — it pays for the download in about a week.",
    pullQuote:
      "The case for local LLMs in coding is not 'replacement'. It's 'a private co-worker who's always available for the small stuff'.",
    featured: false,
  },
  {
    slug: "qwen-vs-other-coding-models",
    issue: "008",
    title: "Qwen vs other coding models",
    excerpt:
      "A side-by-side look at Qwen-Coder against the usual suspects, judged on the tasks I actually run during a build.",
    category: "experiments",
    date: "2026-05-08",
    readTime: "11 min",
    tags: ["Evaluation", "Benchmarks"],
    lede:
      "I ran Qwen-Coder through the same set of 30 coding tasks I've used to evaluate every model that touches my editor. Here is what held up and what didn't — and where it actually beats the more expensive models.",
    pullQuote:
      "The interesting question is not which model is best. It's which model is best for the specific shape of work you do.",
    featured: false,
  },
  {
    slug: "local-inference-on-low-end-hardware",
    issue: "007",
    title: "Local inference on low-end hardware",
    excerpt:
      "What I learned running 7B and 13B models on a 2019 MacBook Air — and the surprising tasks where it was still useful.",
    category: "experiments",
    date: "2026-04-19",
    readTime: "7 min",
    tags: ["Local LLM", "Hardware"],
    lede:
      "Old laptops are not the AI hardware the marketing pages talk about. But they are real machines that real people own, and the question worth asking is: what can a small model actually do on them?",
    pullQuote:
      "Local inference on weak hardware is not about pushing limits. It's about finding the subset of tasks where 'good enough on my laptop' beats 'great in someone else's cloud'.",
    featured: false,
  },
  {
    slug: "evaluating-rag-systems",
    issue: "006",
    title: "Evaluating RAG systems",
    excerpt:
      "Five metrics I now track on every RAG build — and the one I learned to stop trusting after a quarter of regressions.",
    category: "experiments",
    date: "2026-04-03",
    readTime: "9 min",
    tags: ["RAG", "Evaluation"],
    lede:
      "If you build RAG systems for long enough, you learn the same lesson I did: most of the metrics you start with are vanity. The five I trust now are different, and one of them is the absence of a number.",
    pullQuote:
      "The most useful metric in my RAG dashboard is the rate of 'I don't know' answers — because it's the only one that goes up when the system is being honest.",
    featured: false,
  },
  {
    slug: "how-i-built-my-first-rag-system",
    issue: "005",
    title: "How I built my first RAG system",
    excerpt:
      "A look back at the first retrieval-augmented system I shipped — the parts that aged well and the parts I'd rebuild today.",
    category: "ai-engineering",
    date: "2026-03-21",
    readTime: "12 min",
    tags: ["RAG", "Case Study"],
    lede:
      "My first RAG system was held together with prompt template fragments and a prayer. It also, against the odds, worked well enough to ship. Here's what I'd keep and what I'd throw away if I were building it today.",
    pullQuote:
      "The first RAG system you ship teaches you one thing above all: the model is rarely the bottleneck. The pipeline around it is.",
    featured: false,
  },
  {
    slug: "understanding-embeddings",
    issue: "004",
    title: "Understanding embeddings",
    excerpt:
      "A working explanation of embeddings for engineers who can write the code but want a clearer mental model.",
    category: "ai-engineering",
    date: "2026-03-04",
    readTime: "8 min",
    tags: ["Foundations", "RAG"],
    lede:
      "Embeddings are easy to call and surprisingly hard to reason about. This is the explanation I wish I'd had when I started — light on the linear algebra, heavy on the intuition that actually helps when you're debugging a retrieval system at 2am.",
    pullQuote:
      "An embedding is a promise that 'similar things end up near each other'. The quality of that promise depends on what the model saw during training, not on how big the vector is.",
    featured: false,
  },
  {
    slug: "building-an-agent-from-scratch",
    issue: "003",
    title: "Building an agent from scratch",
    excerpt:
      "A walkthrough of building a small tool-using agent without a framework — what becomes easier and what becomes much, much harder.",
    category: "ai-engineering",
    date: "2026-02-19",
    readTime: "14 min",
    tags: ["Agents", "Tutorial"],
    lede:
      "Every agent framework eventually leaks. The trick is to know what's underneath the leak. I rebuilt a small agent from scratch to find out — and to remind myself that the primitives are smaller than the framework docs imply.",
    pullQuote:
      "An agent is a loop, a model, and a list of tools. Everything else is editorial.",
    featured: false,
  },
];

export function listArticlesByCategory(category) {
  if (category === "all" || !category) return [...ARTICLES];
  return ARTICLES.filter((a) => a.category === category);
}

export function getFeaturedArticle() {
  return ARTICLES.find((a) => a.featured) ?? ARTICLES[0];
}
