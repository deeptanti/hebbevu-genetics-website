import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { getPhoto } from "@/content/media";
import { featuredOutlets } from "@/content/press";

/**
 * "As featured in" row of outlet logos, linking to /about/news. Logos are single-colour (ink)
 * files in the media library; an outlet without a logo shows its name as text.
 * Heights follow each logo's shape, so wide wordmarks and boxy marks look the same size.
 */
const HEIGHTS = [
  [20, "h-logo-s"],
  [26, "h-logo-m"],
  [32, "h-logo-l"],
  [42, "h-logo-xl"],
] as const;

function heightClass(width: number, height: number): string {
  const target = 72 / Math.sqrt(width / height || 1);
  return HEIGHTS.reduce((best, h) => (Math.abs(h[0] - target) < Math.abs(best[0] - target) ? h : best))[1];
}

/** `standalone`: its own page section (no rule below); `id` labels the section for screen readers. */
export function PressStrip({ id, standalone }: { id?: string; standalone?: boolean } = {}) {
  return (
    <div className={standalone ? "flex flex-col items-center gap-5 text-center" : "mb-8 flex flex-col items-center gap-5 border-b border-stone pb-7 text-center"}>
      <p id={id} className="type-label text-graphite">
        As featured in
      </p>
      <ul aria-label="Publications that have covered Hebbevu Genetics" className="grid w-full max-w-prose grid-cols-2 items-center justify-items-center gap-x-7 gap-y-6 md:grid-cols-3">
        {featuredOutlets.map((o) => {
          const logo = getPhoto(o.logo);
          return (
            <li key={o.name} className="flex items-center">
              {logo ? (
                <Image
                  src={logo.src}
                  alt={o.name}
                  width={logo.width}
                  height={logo.height}
                  unoptimized
                  className={`${heightClass(logo.width, logo.height)} w-auto opacity-80`}
                />
              ) : (
                <span className="type-subheading text-ink">{o.name}</span>
              )}
            </li>
          );
        })}
      </ul>
      <Link href="/about/news" className="transition-ui group type-small inline-flex items-center gap-2 font-semibold text-brown hover:text-brown-dark">
        Read the coverage
        <ArrowRight aria-hidden="true" weight="bold" className="transition-move size-4 group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
