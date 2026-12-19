import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-chalk/10 bg-plum-deep px-5 py-20 md:px-10">
      <div className="mx-auto grid max-w-[1440px] gap-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Image
            src="/brand/camera-lockup.png"
            alt="London Rodgers Sport"
            width={420}
            height={262}
            className="h-auto w-[200px] md:w-[240px]"
          />
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-chalk/65">
            Natural-light game day photography. Every season deserves to be remembered. Based in North Texas.
          </p>
        </div>

        <div>
          <p className="tracked text-[10px] font-medium uppercase text-coral">Explore</p>
          <ul className="mt-5 space-y-3 text-sm text-chalk/75">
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
          <p className="tracked text-[10px] font-medium uppercase text-coral">Book</p>
          <ul className="mt-5 space-y-3 text-sm text-chalk/75">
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
      <p className="mx-auto mt-16 max-w-[1440px] text-[11px] tracking-[0.16em] text-chalk/40 uppercase">
        2026 © London Rodgers | Sport
      </p>
    </footer>
  );
}
