import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { PageIntro } from "@/components/PageIntro";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Check availability for game day coverage or team portraits.",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Every season deserves to be remembered."
        copy="Reach out to see if your date is available, or follow along on Instagram for recent work."
      />

      <section className="px-5 pb-20 md:px-8">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-8">
            <div>
              <p className="tracked text-[11px] font-semibold uppercase text-coral">Email</p>
              <a href={`mailto:${site.email}`} className="mt-2 block text-lg hover:text-coral">
                {site.email}
              </a>
            </div>
            <div>
              <p className="tracked text-[11px] font-semibold uppercase text-coral">Instagram</p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-lg hover:text-coral"
              >
                {site.instagramHandle}
              </a>
            </div>
            <div>
              <p className="tracked text-[11px] font-semibold uppercase text-coral">Payments</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-chalk/70">
                Ready to settle an invoice or book a session deposit? Pay securely online.
              </p>
              <a
                href={site.venmo}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex rounded-full border border-chalk/30 px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.18em] hover:border-coral hover:text-coral"
              >
                Make a payment
              </a>
            </div>
          </div>
          <div className="border border-chalk/10 bg-plum-deep p-6 md:p-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
