// ---------------------------------------------------------------------------
// CONCEPT PROJECTS
// ---------------------------------------------------------------------------
// The four finished concept websites shown on the homepage and on
// /possibilities/. Each is a fictional business Matt designed and built, on
// its own GitHub Pages site. They are concepts, never client work, and every
// presentation of them must say so.
//
// Screenshots are real captures of each live demo (no browser chrome), kept
// in one folder per project under public/images/:
//   desktop-960 / desktop-1600 (16:10), mobile-390 / mobile-780 (390:844).
// FORM and Linework were captured 28 Oct and 6 Nov 2026; Transom on
// 13 Nov 2026; Ridge & Row on 30 Nov 2026 (its loop is frames of the live
// demo's roof assembling).
//
// `theme` borrows each demo's own palette so every project keeps its
// identity inside the Stapled. page. Text/background pairs meet WCAG AA.
// ---------------------------------------------------------------------------

import { bathroomDemoUrl, electricianDemoUrl, roofingDemoUrl, scaffoldingDemoUrl } from "./config";

export interface ProjectDetail {
  src: string; // path without the -960/-1600.webp suffix
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  name: string;
  sector: string;
  setting: string;
  summary: string;
  highlights: string[];
  href: string;
  cta: string;
  credit: string;
  imageDir: string;
  desktopAlt: string;
  mobileAlt: string;
  theme: {
    bg: string;
    ink: string;
    muted: string;
    line: string;
    accent: string;
    accentInk: string;
  };
  /** A Stapled. page about websites for this trade, linked from the showcase. */
  guide?: { href: string; label: string };
  motion?: { src: string; poster: string; width: number; height: number; caption: string; alt: string };
  details?: ProjectDetail[];
}

export const projects: Project[] = [
  {
    slug: "transom",
    name: "Transom Scaffolding",
    sector: "Scaffolding contractor",
    setting: "Bristol, Bath and North Somerset",
    summary:
      "Scaffolding is hard to picture until it's up, so the site shows it going up. A townhouse is scaffolded lift by lift as you scroll, explaining each stage from survey to strike, and a postcode checker answers “do you cover me?” before anyone picks up the phone.",
    highlights: [
      "A scaffold that builds itself, stage by stage, as you scroll",
      "Postcode checker with a schematic coverage map",
      "Separate routes for homeowners and main contractors",
      "Quote form, plus photos by WhatsApp for a quicker price",
    ],
    href: scaffoldingDemoUrl,
    cta: "Explore the Transom demo",
    credit:
      "Transom Scaffolding is a fictional business I designed and built. A concept, not client work. Its project photos are licensed images of other people's buildings, labelled as illustrative in the demo.",
    imageDir: "/images/transom-demo",
    desktopAlt:
      "The Transom Scaffolding concept homepage: the headline 'First on site. Last to leave.' in tall white capitals over a black-and-white photo of a scaffolded building, with an orange 'Request a quote' button.",
    mobileAlt:
      "The same concept on a phone, with the headline stacked over the photo above a full-width quote button.",
    theme: {
      bg: "#0e1012",
      ink: "#f1f1ef",
      muted: "#a9adb2",
      line: "rgb(241 241 239 / 0.16)",
      accent: "#ff5a1f",
      accentInk: "#111111",
    },
    motion: {
      src: "/images/transom-demo/build-720.mp4",
      poster: "/images/transom-demo/build-poster-720.webp",
      width: 720,
      height: 798,
      caption: "From the demo: the scaffold goes up as you scroll through the method.",
      alt: "Line drawing of a townhouse being scaffolded: the plan is marked out, then standards, boards and ladders go up one lift at a time.",
    },
    details: [
      {
        src: "/images/transom-demo/coverage",
        alt: "Transom's coverage section: the headline 'Bristol, Bath and around.', a postcode checker and a dark schematic map with rings around the yard near Avonmouth.",
        caption: "Coverage, answered on the page: a postcode checker beside a map of the area.",
      },
    ],
  },
  {
    slug: "linework",
    name: "Linework Electrical",
    sector: "Electrician",
    setting: "Hampshire and the South Coast",
    summary:
      "A calm, exact site for an electrician, where the detail is the selling point. Visitors switch a kitchen's lighting circuits on and off in the opening screen, see how cable routes are planned before the plaster goes on, and reach a quote in four short steps.",
    highlights: [
      "Lighting circuits you can switch on and off",
      "Service pages that explain what's included",
      "A four-step quote journey that takes about two minutes",
      "Clear routes to a quote on every screen",
    ],
    href: electricianDemoUrl,
    cta: "Explore the Linework demo",
    guide: { href: "/websites-for-electricians/", label: "Websites for electricians" },
    credit:
      "Linework Electrical is a fictional brand I designed and built. A concept, not client work. Its images are illustrative, credited in the demo.",
    imageDir: "/images/linework-demo",
    desktopAlt:
      "The Linework Electrical concept homepage: the headline 'Every line accounted for.' beside a kitchen at dusk under three globe pendants, with switches for the lighting circuits.",
    mobileAlt:
      "The same concept on a phone, with the kitchen above the headline, quote button and circuit switches.",
    theme: {
      bg: "#eeede8",
      ink: "#141a26",
      muted: "#4a5161",
      line: "rgb(20 26 38 / 0.14)",
      accent: "#141a26",
      accentInk: "#f4f3ef",
    },
    details: [
      {
        src: "/images/linework-demo/plaster",
        alt: "A Linework section with the headline 'The best electrical work disappears behind the plaster.' over a kitchen drawn in fine wireframe lines.",
        caption: "The same kitchen redrawn as wiring, to explain work customers never see.",
      },
    ],
  },
  {
    slug: "form",
    name: "FORM Bathrooms",
    sector: "Bathroom design and renovation",
    setting: "A renovation company",
    summary:
      "A bathroom company sells a finished room, so this site behaves like a showroom. It tells the story of a renovation chapter by chapter, lets visitors compare material styles side by side, and keeps a route to an enquiry close at every step.",
    highlights: [
      "Scroll-led storytelling, chapter by chapter",
      "Material styles compared side by side",
      "An inspiration gallery with a full-screen viewer",
      "Clear routes to an enquiry on every screen",
    ],
    href: bathroomDemoUrl,
    cta: "Explore the FORM demo",
    credit:
      "FORM Bathrooms is a fictional brand I designed and built. A concept, not client work. Photography is Unsplash inspiration, credited in the demo.",
    imageDir: "/images/form-demo",
    desktopAlt:
      "The FORM Bathrooms concept homepage: the headline 'A better beginning. Every day.' in a fine serif beside a photo of a stone vanity and arched mirror.",
    mobileAlt: "The same concept on a phone, with the headline and buttons stacked above the photo.",
    theme: {
      bg: "#e9e3d9",
      ink: "#1d1b18",
      muted: "#57524a",
      line: "rgb(29 27 24 / 0.14)",
      accent: "#1d1b18",
      accentInk: "#f3efe8",
    },
    details: [
      {
        src: "/images/form-demo/details-section",
        alt: "The demo's 'Small things, done properly' section, with close-up photos of brass tapware and a note on surfaces.",
        caption: "Finishing details, each with its photo credit.",
      },
      {
        src: "/images/form-demo/gallery-section",
        alt: "The demo's 'Rooms worth borrowing from' gallery, explaining the photos are Unsplash inspiration, not FORM projects.",
        caption: "An inspiration gallery that says plainly where its photos come from.",
      },
    ],
  },
  {
    slug: "ridgerow",
    name: "Ridge & Row Roofing",
    sector: "Roofer",
    setting: "Leeds and West Yorkshire",
    summary:
      "A slate roofing demo with a scroll-built roof, a before-and-after project and a quick quote flow. As you scroll, a slate roof is rebuilt from overhead: membrane, battens, then every course from the eaves to the ridge. Then a full re-roof is shown before and after.",
    highlights: [
      "A 3D slate roof that assembles course by course as you scroll",
      "A before-and-after re-roof you can drag across",
      "Re-roofs first, with tiled, flat and repair work given their own place",
      "A three-step quote flow that checks the postcode",
    ],
    href: roofingDemoUrl,
    cta: "Explore the Ridge & Row demo",
    credit:
      "Ridge & Row Roofing is a fictional business I designed and built. A concept, not client work. Its project photos are AI-generated illustrations, labelled in the demo, and the 3D roof is an original model built in code.",
    imageDir: "/images/ridge-row-demo",
    desktopAlt:
      "The Ridge & Row Roofing concept on a laptop: a finished slate roof seen from above on a stone house, beside a count of 1,677 slates laid and the five build stages from rafters to ridge.",
    mobileAlt:
      "The same concept on a phone: the finished slate roof above the slate count, with a full-width quote button at the bottom.",
    theme: {
      bg: "#23272c",
      ink: "#f3f0ea",
      muted: "#a9b0b7",
      line: "rgb(243 240 234 / 0.16)",
      accent: "#a4553b",
      accentInk: "#ffffff",
    },
    motion: {
      src: "/images/ridge-row-demo/build-720.mp4",
      poster: "/images/ridge-row-demo/build-poster-720.webp",
      width: 720,
      height: 798,
      caption: "From the demo: the roof is rebuilt as you scroll, from bare rafters to the ridge.",
      alt: "A stone house seen from above: bare rafters are covered with membrane and battens, then slate is laid course by course from the eaves to the ridge.",
    },
    details: [
      {
        src: "/images/ridge-row-demo/compare",
        alt: "Ridge & Row's featured re-roof: an aerial photo of a slate roof split down the middle, the worn, mossy roof on the left and the new slate on the right, with Before, Split and After buttons.",
        caption: "A featured re-roof, before and after the same roof. The photos are AI-generated and labelled as illustrative.",
      },
    ],
  },
];
