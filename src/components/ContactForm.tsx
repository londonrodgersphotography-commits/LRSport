"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const sport = String(data.get("sport") || "").trim();
    const date = String(data.get("date") || "").trim();
    const message = String(data.get("message") || "").trim();

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Sport / event: ${sport}`,
      `Date: ${date}`,
      "",
      message,
    ].join("\n");

    const href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Availability: ${sport || "game day"}`,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = href;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-chalk/70">
            Name
          </span>
          <input
            required
            name="name"
            className="w-full border border-chalk/20 bg-transparent px-4 py-3 text-chalk outline-none transition focus:border-coral"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-chalk/70">
            Email
          </span>
          <input
            required
            type="email"
            name="email"
            className="w-full border border-chalk/20 bg-transparent px-4 py-3 text-chalk outline-none transition focus:border-coral"
          />
        </label>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-chalk/70">
            Sport or event
          </span>
          <input
            name="sport"
            placeholder="Baseball, football, team portraits..."
            className="w-full border border-chalk/20 bg-transparent px-4 py-3 text-chalk outline-none transition placeholder:text-chalk/35 focus:border-coral"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-chalk/70">
            Date
          </span>
          <input
            name="date"
            type="date"
            className="w-full border border-chalk/20 bg-transparent px-4 py-3 text-chalk outline-none transition focus:border-coral"
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.22em] text-chalk/70">
          Tell me about the game or team
        </span>
        <textarea
          required
          name="message"
          rows={5}
          className="w-full border border-chalk/20 bg-transparent px-4 py-3 text-chalk outline-none transition focus:border-coral"
        />
      </label>
      <button
        type="submit"
        className="rounded-full bg-coral px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-plum transition hover:bg-chalk"
      >
        Check availability
      </button>
      {sent ? (
        <p className="text-sm text-chalk/70">
          Your email app should open with the details filled in. If it does not, write to {site.email}.
        </p>
      ) : null}
    </form>
  );
}
