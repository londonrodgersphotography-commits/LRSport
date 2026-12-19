import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { site, work } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Sports photography from London Rodgers | Sport, including the baseball portfolio album.",
};

export default function PortfolioPage() {
  const [lead, second, third, ...rest] = work;

  return (
    <>
      <PageIntro
        kicker="Portfolio"
        title="The season captured, frame by frame"
        action={
          <a href={site.sportsPortfolio} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            View Full Portfolio
          </a>
        }
      />

      <section className="px-5 pb-8 md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-4 lg:grid-cols-[1.4fr_0.8fr]">
          <figure className="flex h-full flex-col">
            <div className="photo-frame relative aspect-[4/5] min-h-[420px] flex-1 lg:aspect-auto">
              <Image src={lead.src} alt={lead.alt} fill unoptimized className="object-cover object-[center_32%] lg:object-[center_12%]" sizes="(max-width: 1024px) 100vw, 60vw" priority />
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
                  <Image src={frame.src} alt={frame.alt} fill unoptimized={frame.src.includes("showcase-") || frame.src.includes("eli-helmet") || frame.src.includes("football-huddle")} className={`object-cover ${frame.src.includes("football-huddle") ? "object-left" : "object-top"}`} sizes="(max-width: 1024px) 100vw, 35vw" />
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
                <Image src={frame.src} alt={frame.alt} fill unoptimized={frame.src.includes("eagles-") || frame.src.includes("showcase-") || frame.src.includes("eli-")} className={`object-cover ${frame.src.includes("eagles-") ? "object-[center_30%]" : ""} ${frame.src.includes("interview") ? "object-[72%_center]" : ""}`} sizes="(max-width: 768px) 100vw, 33vw" />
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
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <a href={site.sportsPortfolio} target="_blank" rel="noopener noreferrer" className="photo-frame relative block aspect-[4/5] lg:aspect-[4/5]">
            <Image
              src="/images/work/portfolio-catcher.jpg"
              alt="Catcher in a black helmet and chest protector looking toward the field"
              fill
              unoptimized
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
          </a>
          <div>
            <p className="tracked text-[10px] font-medium uppercase text-coral">Galleries</p>
            <h2 className="mt-4 text-3xl font-medium uppercase tracking-tight md:text-5xl">Sports portfolio</h2>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-plum/70">
              Game-day photographs from baseball, football, volleyball, cheer, and showcase weekends.
            </p>
            <a href={site.sportsPortfolio} target="_blank" rel="noopener noreferrer" className="btn btn-ink mt-10">
              View Portfolio
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
