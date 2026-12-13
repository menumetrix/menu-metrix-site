import { reportParts } from "../content";

export function Inside() {
  return (
    <section id="inside" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="mb-4 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#9aefe4]">
          <span className="h-px w-8 bg-[linear-gradient(90deg,#06b6d4,#10b981)]" />
          The full report
        </p>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-[12em] font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.03em] text-white">
            What’s inside the full report
          </h2>
          <p className="max-w-sm text-base leading-relaxed text-zinc-400">
            Four parts. One PDF. Prepared for the person who sets the menu, not
            pulled from a shared template.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
          {reportParts.map((part) => (
            <article key={part.index} className="bg-[#050505] p-7 transition hover:bg-[#0c0c0c] md:p-9">
              <p className="font-display text-sm tracking-[0.18em] text-[#9aefe4]">{part.index}</p>
              <h3 className="mt-4 font-display text-2xl font-medium tracking-[-0.02em] text-white">
                {part.title}
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-zinc-400">{part.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
