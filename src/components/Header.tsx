"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled || open ? "bg-plum/95 backdrop-blur-md" : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 md:px-10">
          <Link href="/" className="relative z-50 flex items-center gap-3" aria-label={site.name}>
            <Image
              src="/brand/monogram.png"
              alt=""
              width={120}
              height={92}
              className="h-9 w-auto md:h-10"
              priority
            />
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.32em] text-chalk sm:block">
              London Rodgers
              <span className="text-coral"> | </span>
              Sport
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-[11px] font-medium uppercase tracking-[0.24em] transition ${
                    active ? "text-coral" : "text-chalk/75 hover:text-chalk"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a href={`mailto:${site.email}`} className="btn btn-coral min-h-10 px-4">
              Check availability
            </a>
          </nav>

          <button
            type="button"
            className="relative z-50 flex h-10 w-10 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="flex w-5 flex-col gap-1.5">
              <span className={`h-px w-full bg-chalk transition ${open ? "translate-y-[7px] rotate-45" : ""}`} />
              <span className={`h-px w-full bg-chalk transition ${open ? "opacity-0" : ""}`} />
              <span className={`h-px w-full bg-chalk transition ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-40 bg-plum transition duration-300 lg:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex h-full flex-col justify-end gap-5 px-6 pb-16 pt-24" aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-4xl font-medium tracking-tight text-chalk">
              {item.label}
            </Link>
          ))}
          <a href={`mailto:${site.email}`} className="btn btn-coral mt-6 w-fit">
            Check availability
          </a>
        </nav>
      </div>
    </>
  );
}
