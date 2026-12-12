const siteName = "The Systems Notebook";

export const l10n = {
  locale: "en",
  site: {
    name: siteName,
    homeLabel: `${siteName} home`,
    titleTemplate: `%s | ${siteName}`,
    description:
      "An interactive engineering laboratory to explore, build and understand scalable systems.",
  },
  notebook: {
    journal: "INDEPENDENT ENGINEERING JOURNAL",
    volume: "VOL. 01 — 2026",
    subtitle: "A LABORATORY FOR SYSTEM DESIGN",
    motto: "Think in systems.",
    method: "BUILD · OBSERVE · UNDERSTAND",
    pageLabel: "Notebook page",
    tabsLabel: "Notebook pages",
    tabs: {
      overview: { label: "Overview", compactLabel: "Overview" },
      experiments: { label: "Experiments", compactLabel: "Exp" },
      architecture: { label: "Architecture", compactLabel: "Arch" },
    },
    footerLabel: "Project links",
    github: "GitHub",
    theme: {
      toggle: "Toggle theme",
      light: "Switch to light theme",
      dark: "Switch to dark theme",
    },
  },
  overview: {
    bookmark: "Field note / 01",
    heading: {
      beforeEmphasis: "Understand the systems ",
      emphasis: "behind",
      afterEmphasis: " the software.",
    },
    description:
      "A working notebook for exploring scalable software. Follow a request, inspect an algorithm, and see where the trade-offs come from.",
    experimentsLink: "Browse the experiment index",
  },
  architecture: {
    heading: "Follow the request",
    description:
      "This conceptual diagram traces a request through a gateway, application services, and a shared data layer.",
    diagram: {
      heading: "SYSTEM TOPOLOGY",
      caption: "FIG. 001 / DISTRIBUTED ARCHITECTURE",
      modelView: "MODEL VIEW",
      ariaLabel:
        "Conceptual request flow from clients through an API gateway and application services to a cache and database.",
      client: { title: "CLIENT", description: "Requests" },
      gateway: { title: "API GATEWAY", description: "Routing" },
      services: { title: "APP SERVICES", description: "Business logic" },
      data: { title: "DATA LAYER", description: "Cache + Database" },
    },
  },
  experiments: {
    bookmark: "Contents",
    heading: "Experiment index",
    conceptsLabel: "Study concepts",
    openLink: (title: string) => `Open ${title}`,
    status: {
      available: "Available",
      "in-development": "In development",
      planned: "Planned",
    },
    countMinSketch: {
      title: "Count-Min Sketch",
      category: "Data structures",
      description:
        "Explore probabilistic frequency estimation, hash collisions and memory trade-offs.",
      concepts: ["Hash Functions", "Probability", "Memory Trade-offs"],
      studyQuestion:
        "How much memory can we save before estimates become unreliable?",
    },
    countMinSketchPreview: {
      heading: "Frequency matrix",
      summary: "4 hash functions · sample counters",
    },
    rateLimiter: {
      title: "Rate Limiter",
      category: "Distributed systems",
      description:
        "Compare fixed window, sliding window and token bucket algorithms.",
      concepts: ["Token Bucket", "Sliding Window", "Redis"],
    },
    loadBalancer: {
      title: "Load Balancer",
      category: "Traffic management",
      description:
        "Explore request distribution and compare different routing strategies.",
      concepts: ["Round Robin", "Least Connections", "Health Checks"],
    },
  },
} as const;
