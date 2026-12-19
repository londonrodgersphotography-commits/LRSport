import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";
import { galleries, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Sports photography galleries from London Rodgers | Sport.",
};

const frames = [
  { src: "/images/hero-home-plate.jpg", alt: "Play at home plate", span: "md:col-span-2" },
  { src: "/images/pitcher.jpg", alt: "Pitcher in his wind-up", span: "" },
  { src: "/images/dugout-portrait.jpg", alt: "Young baseball player in the dugout", span: "" },
  { src: "/images/football-portrait.jpg", alt: "Football player at golden hour", span: "" },
  { src: "/images/volleyball.jpg", alt: "Volleyball player watching the serve", span: "" },
  { src: "/images/cheer.jpg", alt: "Cheerleaders on the sideline", span: "md:col-span-2" },
  { src: "/images/flag-football.jpg", alt: "Flag football play on the grass", span: "" },
  { src: "/images/youth-smile.jpg", alt: "Youth baseball player smiling with a bat", span: "" },
  { src: "/images/showcase.jpg", alt: "College showcase players gathered on the infield", span: "" },
  { src: "/images/fall-ball.jpg", alt: "Varsity baseball players watching from the dugout rail", span: "" },
];

export default function PortfolioPage() {
  return (
    <>
      <PageIntro
        kicker="Portfolio"
        title="The season, frame by frame."
        copy="Game day coverage across baseball, football, volleyball, cheer, and showcase weekends. Open a gallery for the full set."
      />

      <section className="px-5 pb-16 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-3 md:auto-rows-[minmax(220px,26vw)] md:grid-cols-3">
          {frames.map((frame) => (
            <div key={frame.src} className={`photo-frame relative aspect-[4/3] md:aspect-auto ${frame.span}`}>
              <Image src={frame.src} alt={frame.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-chalk px-5 py-20 text-plum md:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="tracked text-[11px] font-semibold uppercase text-coral">Galleries</p>
          <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">Recent sports work</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {galleries.map((gallery) => (
              <a
                key={gallery.href}
                href={gallery.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="photo-frame relative aspect-[4/3]">
                  <Image
                    src={gallery.image}
                    alt={gallery.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-coral">
                  {gallery.sport}
                </p>
                <h3 className="mt-1 text-xl font-bold">{gallery.title}</h3>
                <span className="mt-2 inline-block text-sm text-plum/60 group-hover:text-coral">
                  Open gallery
                </span>
              </a>
            ))}
          </div>
          <a
            href={site.sportsPortfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-12 inline-flex rounded-full bg-plum px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-chalk"
          >
            Full sports portfolio
          </a>
        </div>
      </section>
    </>
  );
}
