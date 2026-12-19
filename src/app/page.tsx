import Image from "next/image";
import Link from "next/link";
import { hero, services, site, sports, work } from "@/lib/site";

export default function HomePage() {
  const feature = work[1];
  const pair = [work[2], work[5]];
  const strip = [work[4], work[3], work[6]];

  return (
    <>
      <section className="pt-16 md:hidden">
        <div className="relative aspect-[1600/958] w-full">
          <Image
            src={hero.src}
            alt={hero.alt}
            fill
            priority
            unoptimized
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="px-5 pb-14 pt-8">
          <p className="tracked text-[10px] font-medium uppercase text-coral">{site.tagline}</p>
          <h1 className="mt-4 text-5xl font-medium leading-[0.92] tracking-tight">
            Every season
            <br />
            has a story.
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-chalk/85">
            Natural-light sports photography capturing athletes at every age and level, from everyday
            game days to the moments that define a season. Proudly serving North Texas.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <a href={`mailto:${site.email}`} className="btn btn-coral">
              Check availability
            </a>
            <Link href="/portfolio" className="btn btn-ghost">
              See the work
            </Link>
          </div>
        </div>
      </section>

      <section className="relative hidden min-h-[100svh] items-end overflow-hidden md:flex">
        <Image
          src={hero.src}
          alt={hero.alt}
          fill
          priority
          unoptimized
          className="object-cover object-[center_62%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-plum/70 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-plum via-plum/55 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-14 pt-36 md:px-10 md:pb-20">
          <p className="tracked text-[10px] font-medium uppercase text-coral md:text-[11px]">{site.tagline}</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-medium leading-[0.92] tracking-tight md:text-7xl lg:text-8xl">
            Every season
            <br />
            has a story.
          </h1>
          <p className="mt-7 max-w-md text-sm leading-relaxed text-chalk/85 md:text-base">
            Natural-light sports photography capturing athletes at every age and level, from everyday
            game days to the moments that define a season. Proudly serving North Texas.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${site.email}`} className="btn btn-coral">
              Check availability
            </a>
            <Link href="/portfolio" className="btn btn-ghost">
              See the work
            </Link>
          </div>
        </div>
      </section>

      <section className="border-y border-chalk/10 px-5 py-5 md:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-medium uppercase tracking-[0.28em] text-chalk/55">
          {sports.map((sport, index) => (
            <span key={sport} className="flex items-center gap-5">
              {sport}
              {index < sports.length - 1 ? <span className="text-coral">/</span> : null}
            </span>
          ))}
        </div>
      </section>

      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <p className="tracked text-[10px] font-medium uppercase text-coral">London Rodgers | Sport</p>
          <h2 className="mt-5 max-w-4xl text-3xl font-medium leading-[1.08] tracking-tight md:text-5xl">
            High Performance. High Resolution.
          </h2>
          <div className="mt-8 max-w-3xl space-y-6 text-[15px] leading-relaxed text-chalk/70 md:text-base">
            <p>The work speaks. The game proves it. The right image makes sure it&apos;s seen.</p>
            <p>
              I&apos;m London, a sports photographer focused on capturing athletes, their defining
              moments, and the relentless work behind every play. From game-day intensity to the
              details that set you apart, I create imagery that puts your talent in focus and your
              story front and center.
            </p>
            <p>Your next opportunity deserves to see you at your best.</p>
          </div>
        </div>
      </section>

      <section className="bg-chalk px-5 py-24 text-plum md:px-10 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="tracked text-[10px] font-medium uppercase text-coral">Selected work</p>
              <h2 className="mt-4 text-3xl font-medium tracking-tight md:text-5xl">Full Effort. Full Focus.</h2>
            </div>
            <Link href="/portfolio" className="text-[11px] font-medium uppercase tracking-[0.22em] text-plum/60 hover:text-coral">
              View the portfolio
            </Link>
          </div>

          <div className="mt-14 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
            <figure className="flex h-full flex-col">
              <div className="photo-frame relative aspect-[4/5] min-h-[420px] flex-1 lg:aspect-auto">
                <Image
                  src={feature.src}
                  alt={feature.alt}
                  fill
                  unoptimized
                  className="object-cover object-[18%_center]"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between text-[11px] uppercase tracking-[0.2em] text-plum/55">
                <span>{feature.caption}</span>
                <span>{feature.sport}</span>
              </figcaption>
            </figure>
            <div className="grid gap-4">
              {pair.map((frame) => (
                <figure key={frame.src}>
                  <div className="photo-frame relative aspect-[4/5]">
                    <Image
                      src={frame.src}
                      alt={frame.alt}
                      fill
                      unoptimized={frame.src.includes("showcase-") || frame.src.includes("eli-helmet") || frame.src.includes("eagles-")}
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 30vw"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-baseline justify-between text-[11px] uppercase tracking-[0.2em] text-plum/55">
                    <span>{frame.caption}</span>
                    <span>{frame.sport}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {strip.map((frame) => (
              <figure key={frame.src}>
                <div className="photo-frame relative aspect-[4/5]">
                  <Image
                    src={frame.src}
                    alt={frame.alt}
                    fill
                    unoptimized={frame.src.includes("showcase-") || frame.src.includes("eli-") || frame.src.includes("football-huddle") || frame.src.includes("eagles-") || frame.src.includes("catcher-portrait-bw")}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <figcaption className="mt-3 flex items-baseline justify-between text-[11px] uppercase tracking-[0.2em] text-plum/55">
                  <span>{frame.caption}</span>
                  <span>{frame.sport}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-[1440px]">
          <p className="tracked text-[10px] font-medium uppercase text-coral">Services</p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight md:text-5xl">From warm-ups to the final out.</h2>
          <div className="mt-14 grid gap-12 md:grid-cols-2">
            {services.map((service) => (
              <article key={service.number} className="border-t border-chalk/15 pt-6">
                <p className="text-[11px] font-medium tracking-[0.22em] text-coral">{service.number}</p>
                <h3 className="mt-4 text-2xl font-medium md:text-3xl">{service.title}</h3>
                <p className="mt-4 max-w-md text-[15px] leading-relaxed text-chalk/70">{service.summary}</p>
              </article>
            ))}
          </div>
          <Link href="/services" className="mt-12 inline-flex text-[11px] font-medium uppercase tracking-[0.22em] text-coral">
            Service details
          </Link>
        </div>
      </section>

      <section className="bg-chalk px-5 py-24 text-plum md:px-10 md:py-32">
        <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="photo-frame relative aspect-[3/4]">
            <Image
              src="/images/work/approach-catcher.jpg"
              alt="Catcher in a gray helmet and navy jersey crouched behind the plate, glove raised"
              fill
              unoptimized
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div>
            <p className="tracked text-[10px] font-medium uppercase text-coral">The approach</p>
            <h2 className="mt-5 text-3xl font-medium leading-[1.08] tracking-tight md:text-5xl">
              The moments you&apos;ll treasure most are rarely the ones you planned.
            </h2>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-plum/70 md:text-base">
              They&apos;re found in quiet confidence before first pitch, muddy cleats, and parents
              watching from the sidelines. I photograph with a documentary eye and an editorial touch,
              giving just enough direction for athletes to feel at ease while leaving room for the
              game to unfold naturally.
            </p>
            <Link href="/about" className="mt-10 inline-flex text-[11px] font-medium uppercase tracking-[0.22em] text-coral">
              About London
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-medium tracking-tight md:text-5xl">Every season deserves to be remembered.</h2>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-chalk/70">
            Reach out to see if your date is available, or follow along on Instagram for recent work.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={`mailto:${site.email}`} className="btn btn-coral min-w-[200px]">
              Check availability
            </a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-ghost min-w-[200px]">
              {site.instagramHandle}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
