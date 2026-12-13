const EMAIL = "menumetrixreports@gmail.com";

export function buildMailto(input: {
  name: string;
  city: string;
  notes: string;
}): string {
  const name = input.name.trim().replace(/\s+/g, " ");
  const city = input.city.trim().replace(/\s+/g, " ");
  const notes = input.notes.trim();
  const subject = `Short preview request — ${name}`;
  const body = [
    "Hello Menu Metrix Team,",
    "",
    "I'd like a short preview of the full report.",
    "",
    `Restaurant: ${name}`,
    `City & State: ${city}`,
    `Notes: ${notes || "—"}`,
  ].join("\n");

  return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const directMailto =
  "mailto:menumetrixreports@gmail.com?subject=Short%20preview%20request";

export const contactEmail = EMAIL;
export const instagramUrl = "https://instagram.com/menu.metrix";
export const instagramHandle = "@menu.metrix";
