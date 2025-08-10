export type Condition = {
  slug: "anxiety" | "ptsd" | "depression" | "addiction" | "adhd";
  title: string;
  summary: string;
  howWeHelp: string[];
};

export const conditions: Condition[] = [
  {
    slug: "anxiety",
    title: "Anxiety",
    summary:
      "Persistent worry, tension, or fear that interferes with daily life. Anxiety often shows up as racing thoughts, restlessness, and avoidance.",
    howWeHelp: [
      "Acceptance & Commitment Therapy (ACT) to reduce struggle with anxious thoughts and build flexible, values‑based action",
      "Somatic techniques for calming the nervous system and improving interoceptive awareness",
      "Mindfulness skills to unhook from worry loops and return to the present",
    ],
  },
  {
    slug: "ptsd",
    title: "PTSD",
    summary:
      "Trauma can leave the nervous system on high alert, with re‑experiencing, hyper‑vigilance, and avoidance that limit life.",
    howWeHelp: [
      "Trauma‑informed care with paced exposure and grounding",
      "Body‑based regulation strategies to restore a sense of safety",
      "Integration support following therapeutic experiences to consolidate learning",
    ],
  },
  {
    slug: "depression",
    title: "Depression",
    summary:
      "Low mood, loss of interest, fatigue, and negative self‑talk can make movement feel impossible. Small, consistent steps create change.",
    howWeHelp: [
      "Behavioral activation aligned with personal values",
      "Cognitive defusion skills to unhook from self‑critical narratives",
      "Holistic routines around sleep, movement, and connection",
    ],
  },
  {
    slug: "addiction",
    title: "Addiction",
    summary:
      "Substance use can become a cycle of relief and regret. Recovery is about building a life that makes sense without the substance.",
    howWeHelp: [
      "Assessment and individualized recovery planning",
      "Motivational and ACT‑consistent approaches to reduce shame and increase effective action",
      "Relapse prevention and skills for craving, stress, and emotion",
    ],
  },
  {
    slug: "adhd",
    title: "ADHD",
    summary:
      "Attention and executive‑function challenges can impact school, work, and relationships. Strengths‑based tools change the experience.",
    howWeHelp: [
      "Practical systems for attention, planning, and energy management",
      "Mindfulness and somatic skills for impulse and stress regulation",
      "Coaching to design environments that work with your brain",
    ],
  },
];


