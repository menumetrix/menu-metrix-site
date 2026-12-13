import { dishes, gapVsAverage, priceScale } from "../content";

const dish = dishes[0];
const previewRows = [
  dish.rows[0],
  dish.rows.find((row) => row.kind === "average"),
  dish.rows[dish.rows.length - 1],
].filter((row) => row !== undefined);

export function Hero() {
  const gap = gapVsAverage(dish);

  return (
    <section className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div className="rise">
          <p className="mb-5 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#9aefe4]">
            <span className="h-px w-8 bg-[linear-gradient(90deg,#06b6d4,#10b981)]" />
            United States · Independent restaurants
          </p>
          <h1 className="max-w-[11em] font-display text-[clamp(2.7rem,6vw,5rem)] font-medium leading-[0.96] tracking-[-0.035em] text-white">
            See how your restaurant actually stacks up nearby.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-zinc-300">
            Menu Metrix prepares a custom report on the restaurants around you —
            competitor menus, pricing, and what guests keep saying in public
            reviews. Written for independent sit-down rooms anywhere in the
            United States. You receive a short preview of the full report first.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#request"
              className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3.5 text-sm font-medium text-[#111] transition hover:bg-zinc-200"
            >
              Request a Short Preview
            </a>
            <a
              href="#sample"
              className="inline-flex items-center justify-center rounded-full border border-white/20 px-5 py-3.5 text-sm font-medium text-white transition hover:border-white/40 hover:bg-white/5"
            >
              View Illustrative Sample
            </a>
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-1 gap-4 border-t border-white/10 pt-6 text-sm text-zinc-400 sm:grid-cols-3">
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-zinc-400">Where</dt>
              <dd className="mt-1 text-zinc-200">Anywhere in the U.S.</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-zinc-400">For</dt>
              <dd className="mt-1 text-zinc-200">Sit-down independents</dd>
            </div>
            <div>
              <dt className="text-[0.68rem] uppercase tracking-[0.16em] text-zinc-400">Delivery</dt>
              <dd className="mt-1 text-zinc-200">A PDF to your inbox</dd>
            </div>
          </dl>
        </div>

        <aside className="rise rise-delay rounded-2xl border border-white/10 bg-white/[0.03] p-5 shadow-[0_30px_80px_-40px_rgba(16,185,129,0.45)] sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#9aefe4]">
                Illustrative sample
              </p>
              <p className="mt-2 font-display text-xl text-white">Harbor & Oak Kitchen</p>
              <p className="text-sm text-zinc-400">Charleston, South Carolina</p>
            </div>
            <p className="text-sm text-zinc-300 sm:text-right">
              <span className="font-display text-2xl text-white">+${gap}</span>
              <span className="ml-2 text-xs text-zinc-400 sm:ml-0 sm:block">vs local average</span>
            </p>
          </div>

          <p className="mt-6 text-xs uppercase tracking-[0.16em] text-zinc-400">
            {dish.name}
          </p>
          <ul className="mt-3 space-y-3">
            {previewRows.map((row) => (
              <li key={row.name} className="grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1">
                <span className="text-sm text-zinc-300">
                  {row.kind === "you" ? "Your menu" : row.name}
                </span>
                <span className="text-sm tabular-nums text-white">${row.price}</span>
                <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <span
                    className={`block h-full rounded-full ${
                      row.kind === "you"
                        ? "bg-[linear-gradient(90deg,#06b6d4,#10b981)]"
                        : row.kind === "average"
                          ? "bg-white/70"
                          : "bg-white/25"
                    }`}
                    style={{ width: `${(row.price / priceScale) * 100}%` }}
                  />
                </span>
              </li>
            ))}
          </ul>
          <a
            href="#sample"
            className="mt-6 inline-flex text-sm text-[#9aefe4] underline-offset-4 hover:underline"
          >
            Open the full illustrative excerpt
          </a>
        </aside>
      </div>
    </section>
  );
}
