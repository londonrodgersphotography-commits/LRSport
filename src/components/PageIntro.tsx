import type { ReactNode } from "react";

export function PageIntro({
  kicker,
  title,
  copy,
  action,
}: {
  kicker: string;
  title: string;
  copy?: string;
  action?: ReactNode;
}) {
  return (
    <section className="px-5 pb-14 pt-36 md:px-10 md:pt-44">
      <div className="mx-auto max-w-[1440px]">
        <p className="tracked text-[10px] font-medium uppercase text-coral">{kicker}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-medium leading-[1.02] tracking-tight md:text-6xl lg:text-7xl">
          {title}
        </h1>
        {copy ? (
          <p className="mt-7 max-w-2xl text-base leading-relaxed text-chalk/70 md:text-lg">{copy}</p>
        ) : null}
        {action ? <div className="mt-8">{action}</div> : null}
      </div>
    </section>
  );
}
