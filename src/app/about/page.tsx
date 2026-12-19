import type { Metadata } from "next";
import Image from "next/image";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "About",
  description: "London Rodgers photographs game day with a documentary eye and an editorial touch.",
};

export default function AboutPage() {
  return (
    <>
      <PageIntro
        kicker="About"
        title="A documentary eye. An editorial touch."
        copy="I'm London, a sports photographer with a soft spot for baseball. I chase the quiet inning between the cheers and the dusty gloves."
      />

      <section className="px-5 pb-20 md:px-8">
        <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-2">
          <div className="photo-frame relative aspect-[3/4]">
            <Image
              src="/images/dugout-portrait.jpg"
              alt="Young baseball player watching from the dugout"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-5 text-[15px] leading-relaxed text-chalk/80 md:text-base">
            <p>
              The moments you&apos;ll treasure most are rarely the ones you planned. They&apos;re
              found in quiet confidence before first pitch, muddy cleats, and parents watching from
              the sidelines.
            </p>
            <p>
              I photograph with a documentary eye and an editorial touch, giving just enough
              direction for athletes to feel at ease while leaving room for authentic moments to
              unfold naturally. The result is imagery that captures more than how the moment looked.
              It preserves how it felt.
            </p>
            <p>
              London Rodgers | Sport is natural-light game day photography. Baseball is home base,
              and the same eye covers football, volleyball, cheer, and showcase weekends.
            </p>
            <div className="grid gap-4 pt-4 sm:grid-cols-2">
              <div className="photo-frame relative aspect-[4/5]">
                <Image
                  src="/images/youth-smile.jpg"
                  alt="Youth baseball player smiling with a bat on his shoulders"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
              <div className="photo-frame relative aspect-[4/5]">
                <Image
                  src="/images/helmet-detail.jpg"
                  alt="Detail of a football helmet before kickoff"
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 25vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
