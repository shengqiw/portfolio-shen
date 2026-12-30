import type { ImageMetadata } from "astro";
import jeetio from "../assets/projects/jeetio.png";
import quantum from "../assets/projects/quantum-markets.png";

export interface Featured {
  slug: string;
  name: string;
  summary: string;
  points: string[];
  stack: string;
  image: ImageMetadata;
  alt: string;
  live: string;
  code: string;
}

export const featured: Featured[] = [
  {
    slug: "jeetio",
    name: "Jeetio",
    summary:
      "A free Clash Royale site with player and clan stats and an AI deck builder. War Decks builds four decks from the cards a player really owns, at their real levels.",
    points: [
      "Plain code builds the legal lineups. The language model picks between them and explains the choice.",
      "Every card the model swaps is checked again before a player sees it.",
      "If the model is down, the site falls back to rule-based picks and says so.",
      "A fixed set of test decks is scored on every release and once a week.",
    ],
    stack: "Next.js, React, TypeScript, Gemini",
    image: jeetio,
    alt: "Jeetio logo, a gorilla in a pirate hat, above the words Clash Royale clan, stats and Deck AI",
    live: "https://www.jeetio.com",
    code: "https://github.com/shengqiw/ClashRoyaleJeetio",
  },
  {
    slug: "quantum-markets",
    name: "Quantum Markets",
    summary:
      "A 3D view of the single electron in a hydrogen atom. Look at the cloud of where it might be, then measure atoms one at a time and watch the results fill in the same shape.",
    points: [
      "Uses the exact textbook solutions for hydrogen, not an artist's impression.",
      "Runs 14 self-checks on every load, including the graphics card against the processor.",
      "One HTML file, with no build step.",
    ],
    stack: "JavaScript, three.js, WebGL",
    image: quantum,
    alt: "Glowing six-lobed electron cloud on black, coloured by phase",
    live: "https://quantum.shenconsultancy.com",
    code: "https://github.com/shengqiw/quantum-markets",
  },
];

export interface Other {
  name: string;
  what: string;
  stack: string;
  year: string;
  code: string;
  live?: string;
}

export const others: Other[] = [
  { name: "Cozy Threads", what: "Clothing storefront with card checkout.", stack: "Next.js, MUI, Stripe", year: "2026", code: "https://github.com/shengqiw/cozy-threads" },
  { name: "Tumbleweed", what: "Android app for planning road trips on a map.", stack: "React Native, Expo, Google Maps", year: "2023", code: "https://github.com/shengqiw/tumbleweed" },
  { name: "HireKey", what: "Job board front end for posting work and finding local people.", stack: "React, MUI", year: "2022", code: "https://github.com/shengqiw/hirekey" },
  { name: "SeekMyTeam", what: "Team project that matches Purdue students with projects that need them.", stack: "Node.js, Angular", year: "2019", code: "https://github.com/shengqiw/SeekMyTeam" },
  { name: "Aqua Pong", what: "Browser game with a live chat server, built for a systems programming class.", stack: "JavaScript, Node.js, Socket.IO", year: "2018", code: "https://github.com/shengqiw/BeerPong" },
  { name: "Weather", what: "Small page that shows today's weather beside a to-do list.", stack: "JavaScript, jQuery", year: "2018", code: "https://github.com/shengqiw/weather" },
  { name: "Blackjack", what: "Blackjack in the browser.", stack: "JavaScript", year: "2018", code: "https://github.com/shengqiw/blackjack" },
];
