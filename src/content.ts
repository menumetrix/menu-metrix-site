export type PriceKind = "you" | "average" | "rival";

export type PriceRow = {
  name: string;
  price: number;
  kind: PriceKind;
};

export type Dish = {
  id: string;
  name: string;
  rows: PriceRow[];
  insight: string;
};

export const priceScale = 48;

export const dishes: Dish[] = [
  {
    id: "ribeye",
    name: "Cast-Iron Ribeye",
    insight:
      "The ribeye sits $6 above the local average and $11 above the lowest nearby room. Guests comparing menus will see that gap before they ever see the dining room.",
    rows: [
      { name: "Harbor & Oak Kitchen", price: 42, kind: "you" },
      { name: "Salt & Pine", price: 38, kind: "rival" },
      { name: "Local average", price: 36, kind: "average" },
      { name: "The Linden Room", price: 34, kind: "rival" },
      { name: "Marlowe's Table", price: 31, kind: "rival" },
    ],
  },
  {
    id: "halibut",
    name: "Pan-Seared Halibut",
    insight:
      "Halibut is only $2 above the local average — a small gap beside the ribeye. The report reads the menu plate by plate, not as one blended number.",
    rows: [
      { name: "Harbor & Oak Kitchen", price: 36, kind: "you" },
      { name: "Salt & Pine", price: 35, kind: "rival" },
      { name: "Local average", price: 34, kind: "average" },
      { name: "The Linden Room", price: 33, kind: "rival" },
      { name: "Marlowe's Table", price: 32, kind: "rival" },
    ],
  },
  {
    id: "tagliatelle",
    name: "Mushroom Tagliatelle",
    insight:
      "The tagliatelle is priced under the market: $2 below the local average. A full report flags plates priced ahead of nearby rooms and plates priced behind them.",
    rows: [
      { name: "Harbor & Oak Kitchen", price: 24, kind: "you" },
      { name: "Marlowe's Table", price: 28, kind: "rival" },
      { name: "Local average", price: 26, kind: "average" },
      { name: "The Linden Room", price: 26, kind: "rival" },
      { name: "Salt & Pine", price: 25, kind: "rival" },
    ],
  },
];

export function gapVsAverage(dish: Dish): number {
  const you = dish.rows.find((row) => row.kind === "you");
  const average = dish.rows.find((row) => row.kind === "average");
  return (you?.price ?? 0) - (average?.price ?? 0);
}

export type Place = {
  name: string;
  rating: number;
  reviews: number;
  you: boolean;
};

export const places: Place[] = [
  { name: "Harbor & Oak Kitchen", rating: 4.6, reviews: 128, you: true },
  { name: "The Linden Room", rating: 4.7, reviews: 640, you: false },
  { name: "Salt & Pine", rating: 4.5, reviews: 410, you: false },
  { name: "Marlowe's Table", rating: 4.4, reviews: 890, you: false },
];

export const reviewThemes = {
  praised: [
    {
      title: "Cast-iron ribeye",
      detail: "The dish guests name most often, especially the crust.",
    },
    {
      title: "Weeknight service",
      detail: "Unhurried tables. Guests describe feeling looked after.",
    },
    {
      title: "The room",
      detail: "Low light and corner booths. People book it for occasions.",
    },
    {
      title: "Bread before the meal",
      detail: "A small service note that shows up again and again.",
    },
  ],
  blindSpots: [
    {
      title: "Weekend waits",
      detail: "Long seating delays, with little word from the host stand.",
    },
    {
      title: "Pasta temperature",
      detail: "Noodles arriving short of hot, often enough to be a pattern.",
    },
    {
      title: "Vegetarian entrée",
      detail:
        "One substantial meatless plate. Guests who skip the ribeye say the menu runs out of options.",
    },
    {
      title: "Maps visibility",
      detail:
        "The rating holds up. The review count does not, so nearby rooms surface first on Google Maps.",
    },
  ],
};

export const reportParts = [
  {
    index: "01",
    title: "Local Competitor Benchmark",
    body: "Who is cooking nearby, how those rooms are positioned, and where your restaurant sits among them.",
  },
  {
    index: "02",
    title: "Menu & Pricing Audit",
    body: "Signature plates and price points set next to the local average and the menus guests actually compare.",
  },
  {
    index: "03",
    title: "Guest Reviews & Google Visibility",
    body: "The rating, the review count, and the themes guests repeat — and how that reads on Google Maps.",
  },
  {
    index: "04",
    title: "Tailored Ideas for New Dishes, Specials & Events",
    body: "Specific ideas for the menu, drawn from the gaps and from what guests already praise.",
  },
];

export const steps = [
  {
    n: "1",
    title: "Send your restaurant’s name and city",
    body: "Email or Instagram DM with the restaurant’s name and city. That is the whole brief.",
  },
  {
    n: "2",
    title: "Receive a short preview of the full report",
    body: "A short preview of the full report — a quick snapshot of how you compare nearby.",
  },
  {
    n: "3",
    title: "Decide on the full custom report",
    body: "If you want to go further, the full report adds the complete competitor audit and tailored ideas for dishes, specials, and events.",
  },
];

export const faqs = [
  {
    q: "What kind of restaurants do you work with?",
    a: "Independent sit-down restaurants anywhere in the United States. Menu Metrix works with rooms that set their own menu — neighborhood restaurants, not chains.",
  },
  {
    q: "What’s included in the short preview?",
    a: "A short preview of the full report — a quick local snapshot of nearby competitors, pricing, and review themes.",
  },
  {
    q: "How is each report researched?",
    a: "Hands-on analysis of your menu, nearby competitors’ menus and pricing, and public guest reviews. Each report is prepared for one restaurant.",
  },
  {
    q: "How is the report delivered?",
    a: "As a clean, easy-to-read PDF sent straight to your inbox.",
  },
  {
    q: "How do I request a preview?",
    a: "Email menumetrixreports@gmail.com or DM @menu.metrix on Instagram with your restaurant’s name and city.",
  },
];

export const navLinks = [
  { href: "#inside", label: "What’s Inside" },
  { href: "#sample", label: "Sample" },
  { href: "#how", label: "How It Works" },
  { href: "#faq", label: "FAQ" },
];
