import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-chalk/10 bg-plum-deep px-5 py-16 md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image
            src="/brand/camera-lockup.png"
            alt="London Rodgers Sport"
            width={420}
            height={262}
            className="h-auto w-[220px] md:w-[260px]"
          />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-chalk/70">
            Natural-light game day photography. Every season deserves to be remembered.
          </p>
        </div>

        <div>
          <p className="tracked text-[11px] font-semibold uppercase text-coral">Explore</p>
          <ul className="mt-4 space-y-2 text-sm text-chalk/80">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-coral">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.pixieset} target="_blank" rel="noopener noreferrer" className="transition hover:text-coral">
                Client galleries
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="tracked text-[11px] font-semibold uppercase text-coral">Book</p>
          <ul className="mt-4 space-y-2 text-sm text-chalk/80">
            <li>
              <a href={`mailto:${site.email}`} className="transition hover:text-coral">
                {site.email}
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="transition hover:text-coral">
                {site.instagramHandle}
              </a>
            </li>
            <li>
              <a href={site.venmo} target="_blank" rel="noopener noreferrer" className="transition hover:text-coral">
                Make a payment
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl text-[12px] text-chalk/45">
        2026 © London Rodgers | Sport
      </p>
    </footer>
  );
}
