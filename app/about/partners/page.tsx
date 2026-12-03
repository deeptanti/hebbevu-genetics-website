import { FilmSection } from "@/components/blocks/FilmSection";
import { films } from "@/content/pages/films";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/layout/Section";
import { BrandIcon, Button, Card, CTABand, SectionHeader } from "@/components/ui";
import { Photo } from "@/components/ui/Photo";
import { photos } from "@/content/media";
import { aboutPages } from "@/content/pages/about";
import { pageMeta } from "@/lib/metadata";
import { PageSections } from "@/components/layout/PageSections";

const copy = aboutPages.partners;

export const metadata = pageMeta({ ...copy.meta, path: "/about/partners" });

export default function PartnersPage() {
  return (
    <>
      <PageSections
        page="/about/partners"
        sections={{
        "hero": <PageHero
            photo={photos["farm/gir-bull-fence"]}
            kicker="Global Collaboration"
            title={copy.heading}
            lede={copy.lede}
            breadcrumbs={[{ label: "About", href: "/about" }, { label: "Partners" }]}
            actions={[
              { label: "Book a Consultation", href: "/book" },
              { label: "Why Gir matters", href: "/breeds/gir" },
            ]}
          />,
        "brazil": <Section labelledBy="brazil">
            <div className="grid items-center gap-7 lg:grid-cols-2">
              <div className="flex flex-col gap-5">
                <SectionHeader id="brazil" title={copy.brazilHeading} intro={[...copy.brazil]} flush />
                <div>
                  <Button href="/breeds/gir" variant="secondary" arrow>
                    Why Gir matters
                  </Button>
                </div>
              </div>
              <Photo photo={photos["breeds/gir"]} aspect="square" />
            </div>
          </Section>,
        "links": <Section tone="mist" labelledBy="links">
            <SectionHeader id="links" title={copy.linksHeading} intro={copy.linksNote} />
            <ul className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {copy.countries.map((c) => (
                <li key={c.name}>
                  <Card>
                    <BrandIcon name="global" className="mb-5" />
                    <h3 className="type-h3 mb-2 text-ink">{c.name}</h3>
                    <p className="type-small text-graphite">{c.note}</p>
                  </Card>
                </li>
              ))}
            </ul>
          </Section>,
        "films": <FilmSection id="films" block={films.partners} />,
        "world": <FilmSection id="world" tone="mist" block={films.partnersShorts} />,
        "cta": <CTABand
            heading={copy.cta.heading}
            body={copy.cta.body}
            primary={{ label: "Book a Consultation", href: "/book" }}
            secondary={{ label: "Visit the lab", href: "/the-lab" }}
            photo={photos["farm/gir-bull"]}
          />,
        }}
      />
    </>
  );
}
