import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import {
  buildMailto,
  contactEmail,
  directMailto,
  instagramHandle,
  instagramUrl,
} from "../lib/mailto";

export function Request() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [notes, setNotes] = useState("");
  const [tried, setTried] = useState(false);

  const nameMissing = name.trim().length === 0;
  const cityMissing = city.trim().length === 0;
  const ready = !nameMissing && !cityMissing;

  const mailto = useMemo(
    () => (ready ? buildMailto({ name, city, notes }) : ""),
    [ready, name, city, notes],
  );

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setTried(true);
    if (!ready) return;
    window.location.href = mailto;
  }

  return (
    <section id="request" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="mb-4 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#9aefe4]">
            <span className="h-px w-8 bg-[linear-gradient(90deg,#06b6d4,#10b981)]" />
            Start here
          </p>
          <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.03em] text-white">
            Request a short preview of the full report.
          </h2>
          <p className="mt-5 max-w-md text-base leading-relaxed text-zinc-300">
            Send the restaurant’s name and city. The Menu Metrix Team replies
            with a short preview of the full report — a quick snapshot of how
            you compare nearby.
          </p>

          <div className="mt-8 flex flex-col border-t border-white/10">
            <a
              href={directMailto}
              className="group flex items-center justify-between gap-4 border-b border-white/10 py-4"
            >
              <span>
                <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#9aefe4]">
                  Email
                </span>
                <span className="mt-1 block text-white">{contactEmail}</span>
              </span>
              <span className="text-zinc-400 transition group-hover:text-white" aria-hidden="true">
                →
              </span>
            </a>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between gap-4 border-b border-white/10 py-4"
            >
              <span>
                <span className="block text-[0.68rem] uppercase tracking-[0.16em] text-[#9aefe4]">
                  Instagram
                </span>
                <span className="mt-1 block text-white">DM {instagramHandle}</span>
              </span>
              <span className="text-zinc-400 transition group-hover:text-white" aria-hidden="true">
                →
              </span>
            </a>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 md:p-8"
          noValidate
        >
          <div className="space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm text-zinc-300">Restaurant name</span>
              <input
                name="restaurant"
                value={name}
                maxLength={120}
                required
                autoComplete="organization"
                placeholder="Your restaurant"
                aria-invalid={tried && nameMissing}
                aria-describedby={tried && nameMissing ? "name-error" : undefined}
                onChange={(event) => setName(event.target.value)}
                className="w-full rounded-xl border border-white/15 bg-transparent px-4 py-3 text-base text-white outline-none placeholder:text-zinc-400 focus:border-[#2dd4bf]"
              />
              {tried && nameMissing ? (
                <span id="name-error" className="mt-2 block text-sm text-zinc-300">
                  Add the restaurant name so the draft is useful.
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-zinc-300">City & state</span>
              <input
                name="city"
                value={city}
                maxLength={80}
                required
                autoComplete="address-level2"
                placeholder="City, ST"
                aria-invalid={tried && cityMissing}
                aria-describedby={tried && cityMissing ? "city-error" : undefined}
                onChange={(event) => setCity(event.target.value)}
                className="w-full rounded-xl border border-white/15 bg-transparent px-4 py-3 text-base text-white outline-none placeholder:text-zinc-400 focus:border-[#2dd4bf]"
              />
              {tried && cityMissing ? (
                <span id="city-error" className="mt-2 block text-sm text-zinc-300">
                  Add the city and state.
                </span>
              ) : null}
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-zinc-300">
                Notes <span className="text-zinc-400">(optional)</span>
              </span>
              <textarea
                name="notes"
                value={notes}
                maxLength={800}
                rows={4}
                placeholder="Signature dishes, a busy night, anything worth a look."
                onChange={(event) => setNotes(event.target.value)}
                className="w-full resize-y rounded-xl border border-white/15 bg-transparent px-4 py-3 text-base text-white outline-none placeholder:text-zinc-400 focus:border-[#2dd4bf]"
              />
            </label>
          </div>

          {ready ? (
            <a
              href={mailto}
              data-mailto={mailto}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3.5 text-sm font-medium text-[#111] transition hover:bg-zinc-200"
            >
              Open email draft
            </a>
          ) : (
            <button
              type="submit"
              className="mt-6 inline-flex w-full cursor-pointer items-center justify-center rounded-full bg-white px-5 py-3.5 text-sm font-medium text-[#111] transition hover:bg-zinc-200"
            >
              Open email draft
            </button>
          )}
          <p className="mt-3 text-center text-xs leading-relaxed text-zinc-400">
            Opens a draft to {contactEmail} in your mail app. Nothing is stored on a server.
          </p>
        </form>
      </div>
    </section>
  );
}
