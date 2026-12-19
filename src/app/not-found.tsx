import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="tracked text-[11px] font-semibold uppercase text-coral">404</p>
      <h1 className="mt-4 text-4xl font-extrabold">This page is off the field.</h1>
      <Link href="/" className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-coral">
        Back home
      </Link>
    </section>
  );
}
