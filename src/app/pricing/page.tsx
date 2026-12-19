import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Game day photography, team portrait, and Elite Recruiting Package pricing from London Rodgers | Sport.",
};

export default function PricingPage() {
  return (
    <>
      <PageIntro
        kicker="Pricing"
        title="Simple packages for every season."
        copy="Every booking is tailored to your team or game day. Reach out for current availability and a custom quote."
      />

      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-6 lg:grid-cols-3">
          <article className="bg-chalk p-8 text-plum md:p-12">
            <p className="text-[11px] font-medium tracking-[0.22em] text-coral">01</p>
            <h2 className="mt-4 text-3xl font-medium">Game Day Photography</h2>
            <p className="mt-6 text-3xl font-medium">$50/hr</p>
            <p className="mt-6 text-[15px] leading-relaxed text-plum/70">
              Full-game storytelling from warm-ups through the final whistle, capturing the energy,
              emotion, and details that make the season unforgettable.
            </p>
            <ul className="mt-8 space-y-2 text-sm">
              <li>Coverage of a full game</li>
              <li>Action, celebration, and sideline moments</li>
              <li>Online gallery of edited images</li>
              <li>Personal-use download rights</li>
            </ul>
          </article>

          <article className="border border-chalk/15 p-8 md:p-12">
            <p className="text-[11px] font-medium tracking-[0.22em] text-coral">02</p>
            <h2 className="mt-4 text-3xl font-medium">Team Portraits</h2>
            <p className="mt-6 text-3xl font-medium">$50</p>
            <p className="mt-2 text-sm text-chalk/55">Team photo</p>
            <p className="mt-6 text-[15px] leading-relaxed text-chalk/70">
              A 15-20 minute session before or after a game. Includes a traditional team portrait,
              2-3 small group photos if desired, and high-resolution digital downloads.
            </p>
            <ul className="mt-8 space-y-2 text-sm text-chalk/85">
              <li>Traditional team portrait</li>
              <li>2-3 small group photos if desired</li>
              <li>High-resolution digital downloads</li>
            </ul>
            <p className="mt-6 text-sm text-chalk/85">
              Additional single player portraits are $15/player and include two digital downloads of
              your individual player
            </p>
          </article>

          <article className="border border-chalk/15 p-8 md:p-12">
            <p className="text-[11px] font-medium tracking-[0.22em] text-coral">03</p>
            <h2 className="mt-4 text-3xl font-medium">Elite Recruiting Package</h2>
            <p className="mt-6 text-3xl font-medium">$175</p>
            <p className="mt-6 text-[15px] leading-relaxed text-chalk/70">
              A high-resolution portrait for your X profile and recruiting platforms, plus game-day
              coverage for 2 season games.
            </p>
            <ul className="mt-8 space-y-2 text-sm text-chalk/85">
              <li>High-resolution portrait for your X profile and recruiting platforms</li>
              <li>Game-day coverage for 2 season games</li>
              <li>Digital downloads</li>
            </ul>
            <p className="mt-6 text-sm text-chalk/85">
              Games outside of a 25 mile radius will incur additional travel costs.
            </p>
          </article>
        </div>

        <div className="mx-auto mt-12 max-w-[1440px] border-t border-chalk/10 pt-8 text-sm leading-relaxed text-chalk/65">
          <p>Travel fees may apply for locations outside the local area. A retainer secures your date.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${site.email}`} className="btn btn-coral">
              Check availability
            </a>
            <Link href="/contact" className="btn btn-ghost">
              Send the details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
