import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: "Game day coverage and team portraits from London Rodgers | Sport.",
};

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        kicker="Services"
        title="Coverage built around the game."
        copy="Two ways to keep the season: full-game storytelling, and portraits that still look like the athlete after the lights go down."
      />

      <section className="px-5 pb-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          {services.map((service, index) => (
            <article key={service.number} className="border border-chalk/10 bg-plum-deep p-8 md:p-10">
              <p className="text-sm font-semibold text-coral">{service.number}</p>
              <h2 className="mt-3 text-3xl font-extrabold">{service.title}</h2>
              <p className="mt-4 text-[15px] leading-relaxed text-chalk/75">{service.summary}</p>
              <ul className="mt-6 space-y-2 text-sm text-chalk/80">
                {service.details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span className="text-coral">/</span>
                    {detail}
                  </li>
                ))}
              </ul>
              {index === 0 ? (
                <div className="photo-frame relative mt-8 aspect-[16/10]">
                  <Image
                    src="/images/hero-home-plate.jpg"
                    alt="Game day action at home plate"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              ) : (
                <div className="photo-frame relative mt-8 aspect-[16/10]">
                  <Image
                    src="/images/pitcher.jpg"
                    alt="Athlete portrait of a pitcher"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
        <div className="mx-auto mt-12 flex max-w-7xl flex-col gap-4 sm:flex-row">
          <Link
            href="/pricing"
            className="inline-flex items-center justify-center rounded-full bg-coral px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-plum"
          >
            See pricing
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-chalk/30 px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em]"
          >
            Check availability
          </Link>
        </div>
      </section>
    </>
  );
}
