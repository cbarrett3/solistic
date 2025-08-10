export type CoreService = {
  slug: "kap" | "psychotherapy" | "coaching" | "integration";
  title: string;
  summary: string;
  href?: string;
};

export const coreServices: CoreService[] = [
  {
    slug: "kap",
    title: "Ketamine-Assisted Psychotherapy",
    summary:
      "A transformative approach combining ketamine medicine with psychotherapy to help treat depression, anxiety, PTSD, addiction, and other mental health conditions.",
  },
  {
    slug: "psychotherapy",
    title: "Individual Psychotherapy",
    summary:
      "Using Acceptance and Commitment Therapy (ACT), experiential learning, and somatic approaches to build awareness and flexible, values-driven action.",
  },
  {
    slug: "coaching",
    title: "Mental Performance Coaching",
    summary:
      "Develop psychological skills to enhance attention, manage internal stress, and perform at your highest level.",
    href: "/coaching",
  },
  {
    slug: "integration",
    title: "Psychedelic Integration",
    summary:
      "Support for processing insights from psychedelic experiences and creating individualized plans for sustained growth.",
  },
];

export type OptionLine = { label: string; price: string; note?: string };

export const serviceOptions = {
  kap: {
    flow: [
      { label: "Diagnostic assessment", price: "$180 or billed to insurance" },
      { label: "Medical evaluation", price: "$300", note: "private pay only" },
      { label: "Preparation sessions", price: "$150 or billed to insurance" },
      { label: "Ketamine sessions", price: "$450–$550", note: "private pay only" },
      { label: "Integration sessions", price: "$150 or billed to insurance" },
    ] as OptionLine[],
  },
  psychotherapy: {
    flow: [{ label: "55‑minute session", price: "$150" }] as OptionLine[],
  },
  coaching: {
    flow: [
      { label: "60‑minute session", price: "$100" },
      { label: "30‑minute session", price: "$50" },
    ] as OptionLine[],
  },
  integration: {
    flow: [{ label: "60‑minute session", price: "$150 or billed to insurance" }] as OptionLine[],
  },
};


