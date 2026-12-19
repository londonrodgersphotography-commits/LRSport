import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Game day photography and team portrait pricing from London Rodgers | Sport.",
};

export default function PricingPage() {
  return (
    <>
      <PageIntro
        kicker="Pricing"
        title="Simple packages for every season."
        copy="Every booking is tailored to your team or game day. Reach out for current availability and a custom quote."
      />

      <section className="px-5 pb-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
          <article className="bg-chalk p-8 text-plum md:p-10">
            <p className="text-sm font-semibold text-coral">01</p>
            <h2 className="mt-3 text-3xl font-extrabold">Game Day Photography</h2>
            <p className="mt-4 text-2xl font-bold">$50–$100</p>
            <p className="mt-1 text-sm text-plum/60">Dependent on length of game</p>
            <p className="mt-5 text-[15px] leading-relaxed text-plum/75">
              Full-game storytelling from warm-ups through the final whistle, capturing the energy,
              emotion, and details that make the season unforgettable.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              <li>Coverage of a full game</li>
              <li>Action, celebration, and sideline moments</li>
              <li>Online gallery of edited images</li>
              <li>Personal-use download rights</li>
            </ul>
          </article>

          <article className="border border-chalk/15 p-8 md:p-10">
            <p className="text-sm font-semibold text-coral">02</p>
            <h2 className="mt-3 text-3xl font-extrabold">Team Portraits</h2>
            <p className="mt-4 text-2xl font-bold">$50</p>
            <p className="mt-1 text-sm text-chalk/60">Up to 20 athletes</p>
            <p className="mt-5 text-[15px] leading-relaxed text-chalk/75">
              Clean, cohesive team and individual portraits that look as sharp in a yearbook as they
              do on the fridge.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-chalk/85">
              <li>Team group portrait</li>
              <li>Individual athlete portraits</li>
              <li>Online gallery of edited images</li>
            </ul>
          </article>
        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-chalk/10 pt-8 text-sm leading-relaxed text-chalk/70">
          <p>Travel fees may apply for locations outside the local area. A retainer secures your date.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center justify-center rounded-full bg-coral px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-plum"
            >
              Check availability
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-chalk/30 px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em]"
            >
              Send the details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
