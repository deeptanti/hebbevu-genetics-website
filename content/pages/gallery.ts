import type { PhotoKey } from "../media";
import { cmsReader } from "../cms";
import cmsData from "../.cms/pages__gallery.json";

const cms = cmsReader(cmsData, "pages/gallery");

/** Gallery page: every usable photograph, grouped by what it shows. */
export const galleryPage = cms("galleryPage", {
  meta: {
    title: "Gallery: Life at Reynadu Farm",
    description: "Photographs from Hebbevu Genetics: the indigenous herd, the breeds, the lab and the people who run it.",
  },
  title: "Gallery",
  lede: "The herd, the breeds, the lab and the people behind them, photographed at the farm.",
  photosHeading: "Photographs from the farm",
  photosIntro: "Filter by what you want to see, and select any photo to view it full size.",
  videosHeading: "The breeds, in motion",
  groups: ["The herd", "Breeds", "People", "Lab", "The farm"],
  items: [
    ["farm/barn-row", "The herd"],
    ["farm/cow-and-calf", "The herd"],
    ["farm/herd-walking", "The herd"],
    ["farm/calves-resting", "The herd"],
    ["farm/calves-at-barn", "The herd"],
    ["farm/young-calves", "The herd"],
    ["farm/gir-bull", "The herd"],
    ["farm/gir-bull-fence", "The herd"],
    ["farm/jaffarabadi-yard", "The herd"],
    ["breeds/gir", "Breeds"],
    ["farm/marcelo-portrait", "Breeds"],
    ["farm/marcelo-walking", "Breeds"],
    ["breeds/sahiwal", "Breeds"],
    ["breeds/ongole", "Breeds"],
    ["breeds/kankrej", "Breeds"],
    ["breeds/rathi", "Breeds"],
    ["breeds/jaffarabadi", "Breeds"],
    ["breeds/murrah", "Breeds"],
    ["farm/buffalo-group", "The herd"],
    ["breeds/holstein-friesian", "Breeds"],
    ["people/two-with-bull", "People"],
    ["people/team-at-fence", "People"],
    ["people/two-at-fence", "People"],
    ["people/team-member-fence", "People"],
    ["farm/handler-with-calf", "People"],
    ["farm/handler-with-bulls", "People"],
    ["people/handler-long-horns", "People"],
    ["people/handler-white-bull", "People"],
    ["people/handler-red-calf", "People"],
    ["lab/microscope", "Lab"],
    ["lab/bench", "Lab"],
    ["lab/egg-cell", "Lab"],
    ["farm/aerial", "The farm"],
    ["banners/herd-road", "The farm"],
    ["banners/field-herd", "The farm"],
    ["banners/herd-yard", "The farm"],
  ] as [PhotoKey, string][],
  videos: [
    { slug: "gir", name: "Gir" },
    { slug: "kankrej", name: "Kankrej" },
    { slug: "ongole", name: "Ongole" },
    { slug: "jaffarabadi", name: "Jaffarabadi" },
  ],
  cta: {
    heading: "Come and see it for yourself",
    body: "Book a consultation and visit the herd and the lab at Reynadu Farm.",
    primary: { label: "Book a Consultation", href: "/book" },
    secondary: { label: "About the farm", href: "/about/farm" },
  },
});
