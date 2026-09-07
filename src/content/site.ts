// The content model. Engines consume this data and lay it out in radically
// different ways — same information, different structure every refresh.

export interface Project {
  name: string;
  tag: string;
  blurb: string;
  year: string;
}

export interface SiteContent {
  name: string;
  role: string;
  location: string;
  bio: string;
  projects: Project[];
  skills: string[];
  stats: Array<{ label: string; value: string }>;
  quote: { text: string; author: string };
  links: Array<{ label: string; href: string }>;
}

export const content: SiteContent = {
  name: "Iris Nakamura",
  role: "Design Engineer",
  location: "Lisbon / Remote",
  bio: "I build interfaces where craft meets systems. For a decade I've moved between design tooling, generative typography, and the quiet infrastructure that makes teams fast. Currently obsessed with the moment a layout decides what it wants to be.",
  projects: [
    { name: "Helio", tag: "Design System", blurb: "A token architecture that scales from watch to wall without losing its voice.", year: "2025" },
    { name: "Marrow", tag: "CLI / OSS", blurb: "A type-aware CSS generator that reads your components and writes your design tokens back to you.", year: "2024" },
    { name: "Field Notes", tag: "Editorial", blurb: "A print-digital hybrid magazine about how software gets made. Three issues, sold out twice.", year: "2023" },
    { name: "Lattice", tag: "Generative", blurb: "An exhibition of 10,000 unique posters, each one a deterministic function of its seat number.", year: "2022" },
    { name: "Quiet", tag: "App", blurb: "A writing tool that deletes your worst sentence every hour. Surprisingly popular.", year: "2021" },
  ],
  skills: ["TypeScript", "Generative Layout", "Design Tokens", "Typography", "WebGL", "Color Systems", "Tooling", "Editorial"],
  stats: [
    { label: "Years building", value: "12" },
    { label: "Systems shipped", value: "30+" },
    { label: "Talks given", value: "14" },
    { label: "Fonts cut by hand", value: "3" },
  ],
  quote: {
    text: "A design system isn't a constraint. It's a instrument you tune until it can play anything.",
    author: "— field notes, issue 2",
  },
  links: [
    { label: "Read CV", href: "#" },
    { label: "Email", href: "#" },
    { label: "Are.na", href: "#" },
    { label: "GitHub", href: "#" },
  ],
};
