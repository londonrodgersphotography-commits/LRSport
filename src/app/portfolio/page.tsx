import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { galleries, site, work } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Sports photography galleries from London Rodgers | Sport.",
};

export default function PortfolioPage() {
  const [lead, second, third, ...rest] = work;

  return (
    <>
      <PageIntro
        kicker="Portfolio"
        title="The season, frame by frame."
        copy="Selected game-day frames with a clean, editorial eye. Open a gallery for the full set from baseball, football, volleyball, cheer, and showcase weekends."
      />

      <section className="px-5 pb-8 md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-[1.4fr_0.8fr]">
          <figure className="flex h-full flex-col">
            <div className="photo-frame relative aspect-[4/5] min-h-[420px] flex-1 lg:aspect-auto">
              <Image src={lead.src} alt={lead.alt} fill className="object-cover object-[center_30%]" sizes="(max-width: 1024px) 100vw, 60vw" priority />
            </div>
            <figcaption className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.2em] text-chalk/50">
              <span>{lead.caption}</span>
              <span>{lead.sport}</span>
            </figcaption>
          </figure>
          <div className="grid gap-4">
            {[second, third].map((frame) => (
              <figure key={frame.src}>
                <div className="photo-frame relative aspect-[4/5]">
                  <Image src={frame.src} alt={frame.alt} fill className="object-cover object-top" sizes="(max-width: 1024px) 100vw, 35vw" />
                </div>
                <figcaption className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.2em] text-chalk/50">
                  <span>{frame.caption}</span>
                  <span>{frame.sport}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-8 md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-4 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((frame) => (
            <figure key={frame.src}>
              <div className="photo-frame relative aspect-[4/5]">
                <Image src={frame.src} alt={frame.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
              </div>
              <figcaption className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.2em] text-chalk/50">
                <span>{frame.caption}</span>
                <span>{frame.sport}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="mt-16 bg-chalk px-5 py-24 text-plum md:px-10">
        <div className="mx-auto max-w-[1440px]">
          <p className="tracked text-[10px] font-medium uppercase text-coral">Galleries</p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight md:text-5xl">Recent sports work</h2>
          <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {galleries.map((gallery) => (
              <a key={gallery.href} href={gallery.href} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="photo-frame relative aspect-[4/3]">
                  <Image
                    src={gallery.image}
                    alt={gallery.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p className="mt-4 text-[10px] font-medium uppercase tracking-[0.22em] text-coral">{gallery.sport}</p>
                <h3 className="mt-2 text-xl font-medium">{gallery.title}</h3>
                <span className="mt-2 inline-block text-sm text-plum/55 group-hover:text-coral">Open gallery</span>
              </a>
            ))}
          </div>
          <a href={site.sportsPortfolio} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-14">
            Full sports portfolio
          </a>
        </div>
      </section>
    </>
  );
}
