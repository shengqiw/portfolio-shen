export interface Note {
  id: string;
  title: string;
  summary: string;
  body: string[];
  from: { label: string; href: string };
}

const jeetio = "https://github.com/shengqiw/ClashRoyaleJeetio/blob/master";

export const notes: Note[] = [
  {
    id: "let-code-check-the-model",
    title: "Let the model choose, and let code check it",
    summary: "Ordinary code builds every legal lineup first. The model only picks one, suggests a few swaps and explains the plan.",
    body: [
      "A language model asked to build four decks from scratch will sooner or later use a card the player doesn't own, or use one twice. In Jeetio, ordinary code builds every legal lineup first. The model only picks one, suggests a few swaps and explains the plan.",
      "Each swap goes through the same rules as the original lineup, and the finished decks are checked once more at the end. The model adds judgement, and the code keeps it legal.",
    ],
    from: { label: "warAdvisor.ts in Jeetio", href: `${jeetio}/src/lib/warAdvisor.ts` },
  },
  {
    id: "score-it-on-a-schedule",
    title: "Score an AI feature on a schedule, not once",
    summary: "Jeetio's counter-deck feature plays 18 fixed test cases on every release and every Monday. The score is saved in public.",
    body: [
      "Jeetio's counter-deck feature plays 18 fixed test cases on every release and every Monday. Each answer gets six checks, such as whether it is valid, relevant and fast. The score is saved in the repository, so the history is public.",
      "In September 2026 the score went from 30 to 126, where lower is better. The server behind the feature had stopped answering, and the scorecard recorded it in the repository.",
    ],
    from: { label: "Jeetio's scorecard", href: `${jeetio}/eval/scorecard.md` },
  },
  {
    id: "plan-for-the-model-being-down",
    title: "Plan for the day the model is down",
    summary: "Free quotas run out and calls time out. War Decks still returns four legal decks, chosen by rules, and says so.",
    body: [
      "Free model quotas run out and calls time out. When that happens, War Decks still returns four legal decks, chosen by rules, and marks the answer as rule-based.",
      "The fallback also makes the feature easier to test, because most of it runs with no model and no network.",
    ],
    from: { label: "warDecks.ts in Jeetio", href: `${jeetio}/src/lib/warDecks.ts` },
  },
  {
    id: "test-against-known-answers",
    title: "Test against answers you already know",
    summary: "Quantum Markets compares itself with exact results on every load. If they disagree, the page says so.",
    body: [
      "A 3D picture of an electron can look convincing and still be wrong. Quantum Markets compares itself with exact results on every load: average distances, node counts and the wavelength of a well-known hydrogen line.",
      "One more check compares what the graphics card draws with the same sums done on the processor. If they disagree, the page says so.",
    ],
    from: { label: "Quantum Markets on GitHub", href: "https://github.com/shengqiw/quantum-markets#self-test" },
  },
];
