import { cmsReader } from "../cms";
import cmsData from "../.cms/pages__news.json";

const cms = cmsReader(cmsData, "pages/news");

/** /about/news copy. Coverage itself lives in content/press.ts. House style: no em dashes. */
export const newsPage = cms("newsPage", {
  meta: {
    title: "In the News: Press Coverage of Hebbevu Genetics",
    description:
      "Press and media coverage of Hebbevu Genetics, South India’s first private cattle IVF lab: ExpoZebu in Brazil, our 2024 launch, and features on cattle IVF in India.",
  },
  title: "In the news",
  lede: "What the press has written about Hebbevu Genetics, from our 2024 launch to our partnership at ExpoZebu in Brazil.",
  caption: "Mr. Amith Kishan, founder (left), and Mr. Ashrith Kishan, co-founder",
  media: {
    heading: "Media enquiries",
    body: "Writing about cattle IVF, indigenous breeds or Indian dairy? We are happy to help with interviews, farm and lab visits, and photographs.",
  },
});
