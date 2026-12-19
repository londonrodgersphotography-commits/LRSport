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

      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-10">
            <div>
              <p className="tracked text-[10px] font-medium uppercase text-coral">Email</p>
              <a href={`mailto:${site.email}`} className="mt-3 block text-lg hover:text-coral">
                {site.email}
              </a>
            </div>
            <div>
              <p className="tracked text-[10px] font-medium uppercase text-coral">Instagram</p>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-lg hover:text-coral"
              >
                {site.instagramHandle}
              </a>
            </div>
            <div>
              <p className="tracked text-[10px] font-medium uppercase text-coral">Payments</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-chalk/65">
                Ready to settle an invoice or book a session deposit? Pay securely online.
              </p>
              <a href={site.venmo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-5">
                Make a payment
              </a>
            </div>
          </div>
          <div className="border-t border-chalk/10 pt-8 lg:border-t-0 lg:border-l lg:pl-12 lg:pt-0">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
