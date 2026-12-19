export function PageIntro({
  kicker,
  title,
  copy,
}: {
  kicker: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="px-5 pb-12 pt-32 md:px-8 md:pt-40">
      <div className="mx-auto max-w-7xl">
        <p className="tracked text-[11px] font-semibold uppercase text-coral">{kicker}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-chalk/75 md:text-lg">{copy}</p>
      </div>
    </section>
  );
}
