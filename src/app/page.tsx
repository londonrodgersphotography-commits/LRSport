import Image from "next/image";
import Link from "next/link";
import { galleries, services, site, sports } from "@/lib/site";

export default function HomePage() {
  const featured = galleries.slice(0, 6);

  return (
    <>
      <section className="relative flex min-h-[100svh] items-end overflow-hidden">
        <Image
          src="/images/slide-home.jpg"
          alt="Youth baseball player sliding into home plate"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-plum via-plum/70 to-plum/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-plum via-transparent to-plum/40" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-16 pt-32 md:px-8 md:pb-24">
          <p className="tracked text-[11px] font-semibold uppercase text-coral md:text-xs">
            {site.tagline}
          </p>
          <h1 className="mt-5 max-w-3xl text-5xl font-black leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
            Every season
            <br />
            has a story.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-chalk/85 md:text-lg">
            Natural-light game day photography for baseball, football, volleyball, cheer, and the
            weekends that decide a season.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center justify-center rounded-full bg-coral px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-plum transition hover:bg-chalk"
            >
              Check availability
            </a>
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center rounded-full border border-chalk/30 px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-chalk transition hover:border-coral hover:text-coral"
            >
              See the work
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-chalk/10 px-5 py-6 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-chalk/60">
          {sports.map((sport, index) => (
            <span key={sport} className="flex items-center gap-6">
              {sport}
              {index < sports.length - 1 ? <span className="text-coral">/</span> : null}
            </span>
          ))}
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="tracked text-[11px] font-semibold uppercase text-coral">London Rodgers | Sport</p>
            <h2 className="mt-4 max-w-3xl text-3xl font-extrabold leading-tight md:text-5xl">
              Some seasons are measured in competition. Every season deserves to be remembered.
            </h2>
          </div>
          <div className="space-y-4 text-[15px] leading-relaxed text-chalk/75 md:text-base">
            <p>
              I&apos;m London, a sports photographer with a soft spot for baseball. I chase the quiet
              inning between the cheers, the dusty gloves, and the look on an athlete&apos;s face when
              the camera disappears.
            </p>
            <p>
              Whether it&apos;s first pitch or the final whistle, I want your photos to feel like a
              breath of fresh air.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-chalk px-5 py-20 text-plum md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="tracked text-[11px] font-semibold uppercase text-coral">Portfolio</p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">Game day, kept.</h2>
            </div>
            <Link href="/portfolio" className="text-sm font-semibold uppercase tracking-[0.18em] text-plum/70 hover:text-coral">
              View all galleries
            </Link>
          </div>
          <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((gallery) => (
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
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-bold">{gallery.title}</h3>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-coral">
                    {gallery.sport}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className="tracked text-[11px] font-semibold uppercase text-coral">Services</p>
          <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">From warm-ups to the final out.</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.number} className="border-t border-chalk/15 pt-6">
                <p className="text-sm font-semibold text-coral">{service.number}</p>
                <h3 className="mt-3 text-2xl font-extrabold md:text-3xl">{service.title}</h3>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-chalk/75">{service.summary}</p>
              </article>
            ))}
          </div>
          <Link
            href="/services"
            className="mt-10 inline-flex text-sm font-semibold uppercase tracking-[0.18em] text-coral"
          >
            Service details
          </Link>
        </div>
      </section>

      <section className="bg-chalk px-5 py-20 text-plum md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="photo-frame relative aspect-[3/4] max-w-md">
            <Image
              src="/images/portrait-intensity.jpg"
              alt="Close portrait of a baseball player after the play"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div>
            <p className="tracked text-[11px] font-semibold uppercase text-coral">The approach</p>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">
              The moments you&apos;ll treasure most are rarely the ones you planned.
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-plum/75 md:text-base">
              They&apos;re found in quiet confidence before first pitch, muddy cleats, and parents
              watching from the sidelines. I photograph with a documentary eye and an editorial touch,
              giving just enough direction for athletes to feel at ease while leaving room for the
              game to unfold naturally.
            </p>
            <Link
              href="/about"
              className="mt-8 inline-flex text-sm font-semibold uppercase tracking-[0.18em] text-coral"
            >
              About London
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-extrabold md:text-5xl">Every season deserves to be remembered.</h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-chalk/75">
            Reach out to see if your date is available, or follow along on Instagram for recent work.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={`mailto:${site.email}`}
              className="inline-flex min-w-[200px] items-center justify-center rounded-full bg-coral px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-plum"
            >
              Check availability
            </a>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-w-[200px] items-center justify-center rounded-full border border-chalk/30 px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em]"
            >
              {site.instagramHandle}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
