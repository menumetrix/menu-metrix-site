import { contactEmail, instagramHandle, instagramUrl } from "../lib/mailto";
import { steps } from "../content";

export function How() {
  return (
    <section id="how" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <p className="mb-4 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#9aefe4]">
          <span className="h-px w-8 bg-[linear-gradient(90deg,#06b6d4,#10b981)]" />
          How it works
        </p>
        <h2 className="max-w-[14em] font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.03em] text-white">
          A name, a city, and a reply.
        </h2>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
          No portal and no account. The Menu Metrix Team researches the room
          around you and sends the work to your inbox.
        </p>

        <ol className="relative mt-14 grid gap-12 md:grid-cols-3 md:gap-8">
          <span
            className="absolute top-7 right-[16%] left-[16%] hidden h-px bg-white/15 md:block"
            aria-hidden="true"
          />
          {steps.map((step, index) => (
            <li key={step.n} className="relative flex gap-5 md:block">
              <div className="flex flex-col items-center md:items-start">
                <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-[#2dd4bf] bg-[#050505] font-display text-lg text-white">
                  {step.n}
                </span>
                {index < steps.length - 1 ? (
                  <span className="mt-2 w-px flex-1 bg-[#2dd4bf]/40 md:hidden" aria-hidden="true" />
                ) : null}
              </div>
              <div className="md:mt-6">
                <h3 className="font-display text-xl font-medium tracking-[-0.02em] text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#b7e8e2]">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="mt-12 text-sm text-zinc-400">
          Start with{" "}
          <a className="text-white underline-offset-4 hover:underline" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>{" "}
          or{" "}
          <a
            className="text-white underline-offset-4 hover:underline"
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            {instagramHandle} on Instagram
          </a>
          .
        </p>
      </div>
    </section>
  );
}
