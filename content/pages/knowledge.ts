import { cmsReader } from "../cms";
import cmsData from "../.cms/pages__knowledge.json";

const cms = cmsReader(cmsData, "pages/knowledge");

export const knowledgePage = cms("knowledgePage", {
  title: "Knowledge",
  metaDescription:
    "Plain-language answers about cattle IVF, embryo transfer and indigenous breeds, organised by the question you have.",
  lede: "Plain answers, organised by the question you have, not by date.",
  heroActions: [
    { label: "Read the FAQs", href: "/knowledge/faqs" },
    { label: "Open the glossary", href: "/knowledge/glossary" },
  ],
  startHeading: "Start with your question",
  startIntro: "Every article answers one of four questions farmers ask us. Pick yours.",
  topicIcons: { "is-ivf-for-me": "scale", "choosing-genetics": "dna", "how-it-works": "microscope", "who-we-are": "users" },
  shortcuts: [
    { label: "Frequently asked questions", href: "/knowledge/faqs", body: "Short answers to what farmers ask us most." },
    { label: "Glossary", href: "/knowledge/glossary", body: "OPU, ET, CL and vitrification, in plain language." },
  ],
  cta: {
    heading: "Have a question we haven’t answered?",
    body: "Talk to our team about your herd goals.",
    primary: { label: "Book a Consultation", href: "/book" },
    secondary: { label: "Contact us", href: "/contact" },
  },
});

export const articlePageCopy = cms("articlePageCopy", {
  relatedHeading: "More on this question",
  backLabel: "All articles",
});

export const faqPage = cms("faqPage", {
  title: "Frequently asked questions",
  metaDescription:
    "Cattle IVF and embryo transfer FAQs: how IVF works, safety, sex-sorted embryos, surrogate cows, cost, conception rates and how to get started with Hebbevu Genetics.",
  lede: "Straight answers on cattle IVF, embryo transfer, cost and results, from the team that runs South India’s first private cattle IVF lab.",
  intro: "Jump to a topic, or open any question below.",
  heading: "What farmers ask us most",
  sideHeading: "Can’t find your answer?",
  sideBody: "Call or WhatsApp our team. We will talk you through your herd, your goals and which path fits.",
  cta: {
    heading: "Still have a question?",
    body: "You can contact our team to discuss your herd goals.",
    primary: { label: "Book a Consultation", href: "/book" },
    secondary: { label: "Contact us", href: "/contact" },
  },
});

export const glossaryPage = cms("glossaryPage", {
  title: "Glossary",
  metaDescription: "Cattle IVF terms in plain language: OPU, IVF, ET, recipient, CL, vitrification and more.",
  lede: "Nobody should have to pretend they know what OPU means.",
  heading: "Terms in plain language",
  intro: "The words you will hear from our team, explained without the jargon.",
  cta: {
    heading: "Want it explained for your herd?",
    body: "Our team will walk you through the process, step by step.",
    primary: { label: "Book a Consultation", href: "/book" },
    secondary: { label: "How IVF works", href: "/the-lab/how-ivf-works" },
  },
});
