import { cmsReader } from "../cms";
import cmsData from "../.cms/pages__breeds.json";

const cms = cmsReader(cmsData, "pages/breeds");

/** Page copy for /breeds/* that isn't breed data. */
export const breedsPage = cms("breedsPage", {
  metaTitle: "Indigenous Cattle Breeds in India | Hebbevu Genetics",
  metaDescription:
    "Explore indigenous cattle breeds like Ongole, Gir, Sahiwal, and more at Hebbevu Genetics, focused on improving dairy productivity through advanced genetics.",
  gridHeading: "Our breeds",
  gridIntro: "Five indigenous cattle breeds, two Indian buffalo breeds and two global dairy breeds. Each has its own page, and one table compares them all.",
  questionsHeading: "Four questions before you choose",
  questionsIntro: "The right breed depends on your land, your feed and your market more than on any single number.",
  compareLink: "Compare all breeds",
  heroActions: [
    { label: "Compare the breeds", href: "/breeds/compare" },
    { label: "Explore our services", href: "/services" },
  ],
  chartKicker: "On one scale",
  chartHeading: "How much milk each breed gives",
  chartIntro: "Typical daily yield under good management, for every breed. Select a breed to read its full profile.",
  criteria: [
    { title: "Climate adaptability", body: "How the breed copes with heat, humidity and dry seasons on your land.", icon: "thermometer" },
    { title: "Milk productivity", body: "Daily yield and fat, measured against what your market pays for.", icon: "droplet" },
    { title: "Disease resistance", body: "Natural immunity keeps vet bills and losses down.", icon: "shield" },
    { title: "Long-term sustainability", body: "Feed needs, longevity and fertility over a working life.", icon: "leaf" },
  ],
  cta: {
    heading: "Not sure which breed fits your farm?",
    body: "Contact our team for breed selection guidance.",
    primary: { label: "Book a Consultation", href: "/book" },
    secondary: { label: "Explore our services", href: "/services" },
  },
});

export const comparePage = cms("comparePage", {
  title: "Compare the breeds",
  description: "Species, origin, daily and per-lactation milk yield, fat, milk type and body weight for every breed in one table.",
  lede: "Every breed side by side. Use it to narrow the field, then talk to us about your land, feed and market.",
  caption: "Breed comparison. Daily yield: Hebbevu’s typical range under good management. Per lactation, fat and weight: ICAR-NBAGR national breed averages (Holstein: recorded herds abroad).",
  notStated: "Not stated",
  tableHeading: "All breeds, side by side",
  tableIntro: "Daily yield is Hebbevu’s typical range under good management. Per-lactation yield, fat and weight are national breed averages.",
  chartHeading: "Daily yield on one scale",
  heroActions: [
    { label: "Book a Consultation", href: "/book" },
    { label: "All breeds", href: "/breeds" },
  ],
});

export const breedDetailCopy = cms("breedDetailCopy", {
  heroActions: [
    { label: "Book a Consultation", href: "/book" },
    { label: "Compare all breeds", href: "/breeds/compare" },
  ],
  factsHeading: "At a glance",
  glanceIntro:
    "Two kinds of number, side by side: what this breed typically gives under good management, and the national breed average recorded by ICAR-NBAGR across every kind of farm.",
  profileHeading: "Getting to know the",
  sizeNote: "Average adult size, ICAR-NBAGR.",
  strengthsHeading: "Strengths in the field",
  adaptationHeading: "Built for",
  usesHeading: "Used for",
  worldKicker: "Around the world",
  recordsHeading: "Breed records",
  recordsIntro: "The published facts in one place. Averages, not guarantees. Individual animals and well-run herds can do far better.",
  notesHeading: "What to know before you choose",
  sourcesHeading: "Sources",
  sourcesNote: "National averages come from the ICAR-NBAGR breed registry and the NDDB Dairy Knowledge Portal.",
  buffaloNote: "Jaffarabadi is a buffalo breed, not cattle.",
  milkType: {
    a2: "A2 (indigenous zebu breeds are predominantly A2A2)",
    notA2: "Mixed, not reliably A2",
    buffalo: "Buffalo milk",
    unknown: "Not stated",
  },
  traitsHeading: "Key traits",
  strengthLabel: "Strength",
  questionsHeading: "Is this the right breed for you?",
  relatedHeading: "Read more",
  otherBreedsHeading: "Other breeds",
  cta: {
    body: "Tell us about your herd and we will help you decide whether this breed, and IVF, makes sense for you.",
    primary: { label: "Book a Consultation", href: "/book" },
    secondary: { label: "See embryo services", href: "/services/buy-embryos" },
  },
});
