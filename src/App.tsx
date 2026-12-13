import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { How } from "./components/How";
import { Inside } from "./components/Inside";
import { Navbar } from "./components/Navbar";
import { Request } from "./components/Request";
import { Sample } from "./components/Sample";

export default function App() {
  return (
    <div id="top" className="relative">
      <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-[#050505]" />
        <div className="absolute inset-0 bg-[radial-gradient(900px_480px_at_90%_-10%,rgba(16,185,129,0.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(680px_420px_at_-10%_12%,rgba(6,182,212,0.12),transparent_50%)]" />
      </div>

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-[#111]"
      >
        Skip to content
      </a>

      <Navbar />
      <main id="main">
        <Hero />
        <Inside />
        <Sample />
        <How />
        <Faq />
        <Request />
      </main>
      <Footer />
    </div>
  );
}
