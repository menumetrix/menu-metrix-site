import { useState } from "react";
import type { KeyboardEvent } from "react";
import {
  dishes,
  gapVsAverage,
  places,
  priceScale,
  reviewThemes,
} from "../content";
import type { Dish, Place } from "../content";

const tabs = [
  { id: "pricing", label: "Pricing" },
  { id: "google", label: "Google" },
  { id: "themes", label: "Review themes" },
] as const;

type TabId = (typeof tabs)[number]["id"];
type Sort = "volume" | "rating";

function gapLabel(dish: Dish): string {
  const gap = gapVsAverage(dish);
  const amount = Math.abs(gap);
  if (gap > 0) return `+$${amount} vs local average`;
  if (gap < 0) return `−$${amount} vs local average`;
  return "Level with the local average";
}

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((index) => {
        const fill = Math.min(1, Math.max(0, rating - index));
        return (
          <span key={index} className="relative block h-3.5 w-3.5">
            <Star className="text-white/15" />
            <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${fill * 100}%` }}>
              <Star className="text-[#e7c56a]" />
            </span>
          </span>
        );
      })}
    </span>
  );
}

function Star({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`h-3.5 w-3.5 ${className}`} aria-hidden="true">
      <path
        fill="currentColor"
        d="M10 1.7 12.35 7.1l5.85.48-4.46 3.78 1.4 5.68L10 14.15 4.86 17.04l1.4-5.68L1.8 7.58l5.85-.48L10 1.7Z"
      />
    </svg>
  );
}

function PricePanel({
  dish,
  onSelect,
}: {
  dish: Dish;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-white">
            Signature entrée pricing
          </h3>
          <p className="mt-1 text-sm text-zinc-400">
            Your menu, the local average, and three nearby rooms.
          </p>
        </div>
        <p className="text-sm text-[#9aefe4]">{gapLabel(dish)}</p>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="radiogroup" aria-label="Signature entrée">
        {dishes.map((item) => {
          const selected = item.id === dish.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSelect(item.id)}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm transition ${
                selected
                  ? "border-white bg-white text-[#111]"
                  : "border-white/15 text-zinc-300 hover:border-white/30"
              }`}
            >
              {item.name}
            </button>
          );
        })}
      </div>

      <ul className="mt-6 space-y-4">
        {dish.rows.map((row) => (
          <li key={`${dish.id}-${row.name}`}>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <span className="text-sm text-zinc-200">
                {row.name}
                {row.kind === "you" ? (
                  <span className="ml-2 text-[0.65rem] uppercase tracking-[0.14em] text-[#9aefe4]">
                    You
                  </span>
                ) : null}
              </span>
              <span className="text-sm tabular-nums text-white">${row.price}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
              <div
                className={`h-full rounded-full transition-[width] duration-500 ${
                  row.kind === "you"
                    ? "bg-[linear-gradient(90deg,#06b6d4,#10b981)]"
                    : row.kind === "average"
                      ? "bg-white/75"
                      : "bg-white/25"
                }`}
                style={{ width: `${(row.price / priceScale) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-6 border-l-2 border-[#14b8a6] pl-4 text-sm leading-relaxed text-zinc-300">
        {dish.insight}
      </p>
      <p className="mt-4 text-xs text-zinc-400">
        Menu prices in this excerpt are illustrative.
      </p>
    </div>
  );
}

function GooglePanel({
  sort,
  onSort,
}: {
  sort: Sort;
  onSort: (sort: Sort) => void;
}) {
  const ranked = [...places].sort((a, b) =>
    sort === "volume" ? b.reviews - a.reviews : b.rating - a.rating || b.reviews - a.reviews,
  );
  const maxReviews = Math.max(...places.map((place) => place.reviews));
  const you = places.find((place) => place.you);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-white">
            Google rating & review volume
          </h3>
          <p className="mt-1 max-w-md text-sm text-zinc-400">
            A strong rating with a thin review count is easy to miss on Google Maps.
          </p>
        </div>
        <div className="flex rounded-full border border-white/15 p-1" role="radiogroup" aria-label="Sort the local set">
          {(
            [
              ["volume", "By volume"],
              ["rating", "By rating"],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={sort === id}
              onClick={() => onSort(id)}
              className={`cursor-pointer rounded-full px-3 py-1.5 text-sm ${
                sort === id ? "bg-white text-[#111]" : "text-zinc-300"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-y border-white/10 py-4">
        <Stat value={you ? you.rating.toFixed(1) : "—"} label="Your rating" />
        <Stat value={you ? String(you.reviews) : "—"} label="Your reviews" />
        <Stat value="525" label="Median reviews" />
      </div>

      <ol className="mt-2">
        {ranked.map((place, index) => (
          <PlaceRow key={place.name} place={place} rank={index + 1} maxReviews={maxReviews} />
        ))}
      </ol>

      <p className="mt-6 border-l-2 border-[#14b8a6] pl-4 text-sm leading-relaxed text-zinc-300">
        {sort === "volume"
          ? "Sorted by review volume, Harbor & Oak sits last. The 4.6 matches the rooms around it. The count does not — and on Google Maps, both are visible at once."
          : "Sorted by rating, Harbor & Oak looks competitive. Switch to volume and the same 4.6 is a short bar beside rooms with four to seven times the reviews."}
      </p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-xl text-white tabular-nums md:text-2xl">{value}</p>
      <p className="mt-1 text-xs text-zinc-400">{label}</p>
    </div>
  );
}

function PlaceRow({
  place,
  rank,
  maxReviews,
}: {
  place: Place;
  rank: number;
  maxReviews: number;
}) {
  return (
    <li className={`grid gap-2 border-b border-white/10 py-4 ${place.you ? "bg-white/[0.03]" : ""}`}>
      <div className="flex items-start justify-between gap-3">
        <p className="min-w-0 text-sm text-white">
          <span className="mr-2 tabular-nums text-zinc-400">{rank}</span>
          {place.name}
          {place.you ? (
            <span className="ml-2 text-[0.65rem] uppercase tracking-[0.14em] text-[#9aefe4]">You</span>
          ) : null}
        </p>
        <p className="shrink-0 text-right text-sm text-zinc-300">
          <span className="inline-flex items-center justify-end">
            <Stars rating={place.rating} />
            <span className="ml-2 tabular-nums text-white">{place.rating.toFixed(1)}</span>
          </span>
          <span className="sr-only"> out of 5, </span>
          <span className="mt-0.5 block tabular-nums">{place.reviews.toLocaleString("en-US")} reviews</span>
        </p>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
        <div
          className={`h-full rounded-full ${
            place.you ? "bg-[linear-gradient(90deg,#06b6d4,#10b981)]" : "bg-white/30"
          }`}
          style={{ width: `${(place.reviews / maxReviews) * 100}%` }}
        />
      </div>
    </li>
  );
}

function ThemesPanel() {
  return (
    <div>
      <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-white">
        Guest review themes
      </h3>
      <p className="mt-1 max-w-lg text-sm text-zinc-400">
        What recent public reviews keep praising, and the blind spots that keep recurring.
      </p>
      <div className="mt-6 grid gap-8 md:grid-cols-2">
        <ThemeColumn heading="Praised" items={reviewThemes.praised} tone="solid" />
        <ThemeColumn heading="Blind spots" items={reviewThemes.blindSpots} tone="hollow" />
      </div>
    </div>
  );
}

function ThemeColumn({
  heading,
  items,
  tone,
}: {
  heading: string;
  items: { title: string; detail: string }[];
  tone: "solid" | "hollow";
}) {
  return (
    <div>
      <h4 className="text-[0.68rem] font-medium uppercase tracking-[0.18em] text-[#9aefe4]">{heading}</h4>
      <ul className="mt-3">
        {items.map((item) => (
          <li key={item.title} className="flex gap-3 border-t border-white/10 py-3.5">
            <span
              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                tone === "solid" ? "bg-[#14b8a6]" : "border border-[#14b8a6]"
              }`}
              aria-hidden="true"
            />
            <span>
              <span className="block text-sm text-white">{item.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-zinc-400">{item.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Sample() {
  const [tab, setTab] = useState<TabId>("pricing");
  const [dishId, setDishId] = useState(dishes[0].id);
  const [sort, setSort] = useState<Sort>("volume");
  const dish = dishes.find((item) => item.id === dishId) ?? dishes[0];

  function onTabKey(event: KeyboardEvent<HTMLDivElement>) {
    const index = tabs.findIndex((item) => item.id === tab);
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next =
      event.key === "ArrowRight"
        ? tabs[(index + 1) % tabs.length]
        : tabs[(index - 1 + tabs.length) % tabs.length];
    setTab(next.id);
    document.getElementById(`sample-tab-${next.id}`)?.focus();
  }

  return (
    <section id="sample" className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
        <div className="lg:sticky lg:top-28">
          <p className="mb-4 flex items-center gap-3 text-[0.7rem] font-medium uppercase tracking-[0.22em] text-[#9aefe4]">
            <span className="h-px w-8 bg-[linear-gradient(90deg,#06b6d4,#10b981)]" />
            Illustrative sample
          </p>
          <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.03em] text-white">
            A look at the depth of the full report.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-300">
            Harbor & Oak Kitchen is a fictional independent restaurant in
            Charleston, South Carolina. Nothing here is a client. The figures
            show the shape of a Menu Metrix report: pricing gaps, Google
            visibility, and the themes guests repeat.
          </p>
          <dl className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-400">Restaurant</dt>
              <dd className="text-right text-zinc-200">Harbor & Oak Kitchen</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-400">City</dt>
              <dd className="text-right text-zinc-200">Charleston, South Carolina</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-zinc-400">Room</dt>
              <dd className="text-right text-zinc-200">Independent American · 68 seats</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-5 shadow-[0_40px_90px_-48px_rgba(6,182,212,0.55)] sm:p-7">
          <div className="flex items-center justify-between gap-3">
            <p className="font-display text-xs font-medium uppercase tracking-[0.2em] text-white">
              Menu Metrix
            </p>
            <p className="rounded-full border border-[#2dd4bf]/50 px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#9aefe4]">
              Illustrative sample
            </p>
          </div>

          <div
            className="mt-6 flex gap-1 overflow-x-auto rounded-full border border-white/10 p-1"
            role="tablist"
            aria-label="Report excerpt"
            onKeyDown={onTabKey}
          >
            {tabs.map((item) => {
              const selected = tab === item.id;
              return (
                <button
                  key={item.id}
                  id={`sample-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`sample-panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setTab(item.id)}
                  className={`cursor-pointer rounded-full px-3 py-2 text-sm whitespace-nowrap ${
                    selected ? "bg-white text-[#111]" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6" role="tabpanel" id={`sample-panel-${tab}`} aria-labelledby={`sample-tab-${tab}`}>
            {tab === "pricing" ? <PricePanel dish={dish} onSelect={setDishId} /> : null}
            {tab === "google" ? <GooglePanel sort={sort} onSort={setSort} /> : null}
            {tab === "themes" ? <ThemesPanel /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
