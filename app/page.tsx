import { FilmSection } from "@/components/blocks/FilmSection";
import { films } from "@/content/pages/films";
import { BulletList } from "@/components/blocks/BulletList";
import { ContactPanel } from "@/components/blocks/ContactPanel";
import { FaqList } from "@/components/blocks/FaqList";
import { PressStrip } from "@/components/blocks/PressStrip";
import { FeatureGrid } from "@/components/blocks/FeatureGrid";
import { TraceChain } from "@/components/blocks/TraceChain";
import { Section } from "@/components/layout/Section";
import { Button, ButtonGroup, CTABand, SectionHeader } from "@/components/ui";
import { StatsBand } from "@/components/blocks/StatsBand";
import { PageHero } from "@/components/layout/PageHero";
import { PhotoStrip } from "@/components/visuals/PhotoStrip";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/content/media";
import { IvfTimeline } from "@/components/visuals/IvfTimeline";
import { PathChooser } from "@/components/visuals/PathChooser";
import { Ticker } from "@/components/visuals/Ticker";
import { YieldChart } from "@/components/visuals/YieldChart";
import { breeds, parseYield } from "@/content/breeds";
import { homeFaqs } from "@/content/faq";
import { ivfCycle, traceChain, traceExplainer, labIntro } from "@/content/lab";
import { homeCopy } from "@/content/pages/home";
import { pathOptions, servicesCta } from "@/content/services";
import { homeHero, pillars, revolution } from "@/content/site";
import { impactStats } from "@/content/stats";
import { pageMeta } from "@/lib/metadata";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageSections } from "@/components/layout/PageSections";

export const metadata = pageMeta({
  title: "Hebbevu Genetics | Cattle IVF & Embryo Transfer in India",
  description:
    "Hebbevu Genetics offers advanced cattle IVF and embryo transfer services in India, helping farmers improve herd quality with elite indigenous genetics.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  const yieldRows = breeds.map((b) => {
    const [min, max] = parseYield(b.milkYield);
    const img = photos[`breeds/${b.slug}` as keyof typeof photos];
    return { slug: b.slug, name: b.name, epithet: b.epithet, min, max, a2: b.milkType === "A2", image: img && { src: img.src, alt: img.alt } };
  });
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <PageSections
        page="/"
        sections={{
        "hero": <PageHero
            size="tall"
            focus="bottom"
            kicker={homeCopy.heroKicker}
            title={homeHero.heading}
            lede={homeHero.lede}
            photo={photos["farm/barn-row"]}
            slides={[
              photos["farm/barn-row"],
              photos["farm/calves-resting"],
              photos["lab/microscope"],
              photos["farm/marcelo-paddock"],
              photos["people/two-with-bull"],
              photos["farm/aerial"],
            ]}
            actions={[homeCopy.heroActions.primary, homeCopy.heroActions.secondary]}
          />,
        "ticker": <Ticker items={homeCopy.ticker} />,
        "pillars": <Section labelledBy="pillars">
            <SectionHeader id="pillars" title={homeCopy.pillarsHeading} />
            <FeatureGrid items={pillars} columns={4} />
          </Section>,
        "revolution": <Section tone="mist" labelledBy="revolution">
            <div className="grid items-center gap-7 lg:grid-cols-2">
              <Photo photo={photos["people/two-with-bull"]} aspect="photo" caption="Mr. Amith Kishan, founder (left), and Mr. Ashrith Kishan, co-founder" />
              <div className="flex flex-col gap-5">
              <SectionHeader id="revolution" kicker={revolution.kicker} title={revolution.heading} intro={revolution.paragraphs} flush />
              <div className="flex flex-col gap-5 rounded-lg border border-stone bg-white p-5 md:p-6">
                <h3 className="type-h3 text-ink">{revolution.listHeading}</h3>
                <BulletList items={revolution.points} />
                <div>
                  <Button href="/about" variant="ghost" arrow>
                    Know More
                  </Button>
                </div>
              </div>
              </div>
            </div>
          </Section>,
        "stats": <StatsBand title={homeCopy.statsHeading} stats={impactStats} />,
        "films": <FilmSection id="films" tone="mist" block={films.home} />,
        "press": (
            <Section size="compact" labelledBy="press">
              <PressStrip id="press" standalone />
            </Section>
          ),
        "services": <Section labelledBy="services">
            <SectionHeader
              id="services"
              kicker={homeCopy.services.kicker}
              title={homeCopy.services.heading}
              intro={homeCopy.services.intro}
            />
            <PathChooser paths={pathOptions} />
            <ButtonGroup className="mt-6">
              <Button href="/services" variant="secondary">
                Explore our Cattle IVF & Embryo Transfer Services
              </Button>
              <Button href="/services/embryo-transfer" variant="ghost" arrow>
                Embryo transfer & surrogates
              </Button>
            </ButtonGroup>
          </Section>,
        "farm": <Section tone="mist" labelledBy="farm">
            <SectionHeader id="farm" kicker={homeCopy.farm.kicker} title={homeCopy.farm.heading} flush />
            <PhotoStrip
              label={homeCopy.farm.stripLabel}
              photos={[
                photos["farm/cow-and-calf"],
                photos["people/handler-long-horns"],
                photos["farm/calves-at-barn"],
                photos["farm/handler-with-calf"],
                photos["farm/gir-bull"],
                photos["people/handler-white-bull"],
                photos["farm/young-calves"],
                photos["people/handler-red-calf"],
                photos["farm/handler-with-bulls"],
                photos["farm/herd-walking"],
                photos["people/team-at-fence"],
              ]}
            />
          </Section>,
        "lab": <Section labelledBy="lab">
            <div className="mb-6 grid items-end gap-7 lg:grid-cols-2">
              <SectionHeader id="lab" kicker={homeCopy.lab.kicker} title={homeCopy.lab.heading} intro={labIntro.lede} flush />
              <Photo photo={photos["lab/microscope"]} aspect="wide" />
            </div>
            <IvfTimeline days={ivfCycle} />
            <div className="mt-8 grid gap-6 lg:grid-cols-3">
              <div className="flex flex-col gap-3">
                <h3 className="type-h3 text-ink">{homeCopy.lab.traceHeading}</h3>
                <p className="type-small text-graphite">{traceExplainer}</p>
              </div>
              <div className="lg:col-span-2 lg:pt-2">
                <TraceChain links={traceChain} />
              </div>
            </div>
            <div className="mt-6">
              <Button href="/the-lab" variant="secondary" arrow>
                {homeCopy.lab.allLabel}
              </Button>
            </div>
          </Section>,
        "breeds": <Section tone="mist" labelledBy="breeds">
            <SectionHeader id="breeds" kicker={homeCopy.breeds.kicker} title={homeCopy.breeds.heading} />
            <YieldChart rows={yieldRows} caption={homeCopy.breeds.chartCaption} />
            <div className="mt-6">
              <Button href="/breeds" variant="secondary" arrow>
                {homeCopy.breeds.allLabel}
              </Button>
            </div>
          </Section>,
        "faq": <Section labelledBy="faq">
            <div className="grid gap-7 lg:grid-cols-3">
              <SectionHeader
                id="faq"
                title={homeCopy.faqHeading}
                actions={
                  <Button href="/knowledge/faqs" variant="ghost" arrow>
                    All FAQs
                  </Button>
                }
              />
              <div className="lg:col-span-2">
                <FaqList items={homeFaqs} />
              </div>
            </div>
          </Section>,
        "contact": <Section tone="mist" labelledBy="contact">
            <SectionHeader id="contact" title={homeCopy.contactHeading} />
            <ContactPanel wide />
          </Section>,
        "cta": <CTABand heading={servicesCta.heading} body={servicesCta.body} primary={homeCopy.cta.primary} secondary={homeCopy.cta.secondary} />,
        }}
      />
    </>
  );
}
