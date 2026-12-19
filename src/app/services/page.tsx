import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Game day coverage and team portraits from London Rodgers | Sport.",
};

const serviceImages = [
  {
    src: "/images/work/hero-home-play.jpg",
    alt: "Youth baseball play at home plate as the catcher reaches for the tag and the umpire calls it",
    className: "object-cover",
  },
  {
    src: "/images/work/legacy-team-portrait.jpg",
    alt: "Youth baseball team in green Legacy jerseys posing with two coaches on the field",
    className: "object-cover object-top",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        kicker="Services"
        title="Coverage built around the game."
        copy="Two ways to capture the season: full-game storytelling, and portraits that still look like the athlete after the lights go down."
      />

      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-8 lg:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.number} className="border border-chalk/10 bg-plum-deep">
              <div className="photo-frame relative aspect-[16/10]">
                <Image
                  src={serviceImages[index].src}
                  alt={serviceImages[index].alt}
                  fill
                  unoptimized
                  className={serviceImages[index].className}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-8 md:p-10">
                <p className="text-[11px] font-medium tracking-[0.22em] text-coral">{service.number}</p>
                <h2 className="mt-4 text-3xl font-medium">{service.title}</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-chalk/70">{service.summary}</p>
                <ul className="mt-6 space-y-2 text-sm text-chalk/80">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span className="text-coral">/</span>
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="mx-auto mt-12 flex max-w-[1440px] flex-col gap-3 sm:flex-row">
          <Link href="/pricing" className="btn btn-coral">
            See pricing
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Check availability
          </Link>
        </div>
      </section>
    </>
  );
}
