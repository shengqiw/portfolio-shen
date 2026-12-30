import type { ImageMetadata } from "astro";
import quad from "../assets/places/quad-cities.jpg";
import purdue from "../assets/places/purdue.jpg";
import boston from "../assets/places/boston.jpg";
import credits from "./photo-credits.json";

export interface Place {
  name: string;
  alt: string;
  image: ImageMetadata;
  focus: string;
  credit: { title: string; author: string; source: string; license: string; licenseUrl: string };
}

export const places: Place[] = [
  { name: "Quad Cities", image: quad, ...credits.quad },
  { name: "Purdue University", image: purdue, ...credits.purdue },
  { name: "Boston", image: boston, ...credits.boston },
];
