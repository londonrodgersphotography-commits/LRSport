import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-24 text-center">
      <p className="tracked text-[10px] font-medium uppercase text-coral">404</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight">This page is off the field.</h1>
      <Link href="/" className="mt-8 text-[11px] font-medium uppercase tracking-[0.22em] text-coral">
        Back home
      </Link>
    </section>
  );
}
