import { contactEmail, instagramHandle, instagramUrl } from "../lib/mailto";
import { LogoLockup } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:items-end md:justify-between">
        <a href="#top" aria-label="Menu Metrix, back to top">
          <LogoLockup markClassName="h-10 w-auto" wordClassName="text-sm" />
        </a>
        <div className="flex flex-col gap-2 text-sm">
          <a className="text-zinc-300 underline-offset-4 hover:text-white hover:underline" href={`mailto:${contactEmail}`}>
            {contactEmail}
          </a>
          <a
            className="text-zinc-300 underline-offset-4 hover:text-white hover:underline"
            href={instagramUrl}
            target="_blank"
            rel="noreferrer"
          >
            {instagramHandle}
          </a>
        </div>
        <p className="text-sm text-zinc-400">© 2026 Menu Metrix</p>
      </div>
    </footer>
  );
}
