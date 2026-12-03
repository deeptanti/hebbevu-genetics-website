import { cmsReader } from "../cms";
import cmsData from "../.cms/pages__home.json";

const cms = cmsReader(cmsData, "pages/home");

/** Home page layout choices made in the admin panel. */
export const homeLayout = cms("homeLayout", {
  /** The "As featured in" ribbon: under the hero, between the videos and services, above the FAQs, or not shown. */
  pressStrip: "above-services" as "below-hero" | "above-services" | "above-faq" | "hidden",
});

/** Home page copy not covered by shared content files (client doc, Home). */
export const homeCopy = cms("homeCopy", {
  heroActions: {
    primary: { label: "Book Appointment", href: "/book" },
    secondary: { label: "Know More", href: "/about" },
  },
  heroKicker: "South India’s first private cattle IVF lab",
  farm: {
    kicker: "On the farm",
    heading: "The herd, the calves and the people who look after them",
    stripLabel: "Photographs from the farm",
  },
  heroBreeds: ["Gir", "Sahiwal", "Ongole", "Kankrej"],
  /** Marquee strip: the technical register (§13) - breeds, protocols, record points. */
  ticker: ["Gir", "Sahiwal", "Ongole", "Kankrej", "Rathi", "Jaffarabadi", "Murrah", "Holstein Friesian", "Jersey", "IVF", "Embryo transfer", "Sex-sorted embryos", "Checks at day 35 & 60", "Fresh or frozen"],
  pillarsHeading: "Why Choose Hebbevu Genetics",
  statsHeading: "Our Impact in Cattle Genetics",
  services: {
    kicker: "Two ways to work with us",
    heading: "Our Cattle Genetics Services",
    intro: "We provide complete breeding solutions to improve herd quality and productivity. Start with the sentence that’s true for you.",
    links: [
      { label: "Learn about our Advanced IVF Laboratory", href: "/the-lab" },
      { label: "Discover our Indigenous Breeds Program", href: "/breeds" },
    ],
  },
  breeds: {
    kicker: "Native Breeds of Pride",
    heading: "Every breed on one scale",
    chartCaption: "Typical daily milk yield under good management. Ranges, not guarantees: feed, climate, health and handling all move the number. Select a breed to read more.",
    featured: ["gir", "sahiwal", "ongole", "kankrej"],
    allLabel: "See all our breeds",
  },
  lab: {
    kicker: "The Lab",
    heading: "Seven days from egg to embryo",
    traceHeading: "Every embryo traceable, both directions",
    allLabel: "Inside the lab",
  },
  faqHeading: "Frequently Asked Questions",
  contactHeading: "Contact Hebbevu Genetics",
  cta: {
    primary: { label: "Book a Consultation Today", href: "/book" },
    secondary: { label: "Speak with our Cattle Genetics Experts", href: "/contact" },
  },
});
