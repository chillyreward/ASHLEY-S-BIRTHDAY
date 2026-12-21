"use client";

import { useState } from "react";
import { SITE } from "@/data/story";

function WaxSeal({ broken }: { broken: boolean }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={`h-44 w-44 drop-shadow-[0_10px_24px_rgba(0,0,0,.6)] md:h-52 md:w-52 ${broken ? "seal-broken" : ""}`}>
      <path d="M100 6c18 0 22 14 38 16s28 10 28 28 14 22 14 40-14 22-14 40-10 26-28 28-20 14-38 14-22-14-40-14-28-10-28-28-14-22-14-40 14-22 14-40 10-26 28-28S82 6 100 6Z" fill="#7a2b24" />
      <circle cx="100" cy="100" r="62" fill="none" stroke="#c9a063" strokeOpacity=".55" strokeWidth="2" />
      <path d="M100 138c-30-19-42-34-42-50 0-16 11-24 23-24 8 0 15 4 19 11 4-7 11-11 19-11 12 0 23 8 23 24 0 16-12 31-42 50Z" fill="#c9a063" fillOpacity=".92" />
    </svg>
  );
}

export function Hero() {
  const [broken, setBroken] = useState(false);

  function open() {
    setBroken(true);
    window.setTimeout(() => document.getElementById("letters")?.scrollIntoView({ behavior: "smooth" }), 650);
  }

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center px-5 py-16">
      <div className="relative w-full max-w-2xl border border-brass/50 p-2">
        <div className="border border-brass/25 bg-mahogany px-6 py-16 text-center md:px-14 md:py-24">
          <p className="font-script text-4xl text-rose md:text-5xl">for</p>
          <h1 className="font-display mt-1 text-[clamp(4.5rem,18vw,8.5rem)] font-medium italic leading-[0.9] text-paper">
            {SITE.name}
          </h1>
          <p className="font-display mx-auto mt-8 max-w-md text-xl italic leading-snug text-paper/80 md:text-2xl">
            {SITE.subtitle}
          </p>

          <div className="mt-12 flex flex-col items-center">
            <button
              onClick={open}
              aria-label="Break the seal and begin"
              className="relative flex items-center justify-center rounded-full focus-visible:outline-offset-8"
            >
              <WaxSeal broken={broken} />
              <span className={`absolute inset-0 flex items-center justify-center ${broken ? "hidden" : ""}`} />
            </button>
            <p className="mt-5 text-base text-paper/70">Tap the seal to open</p>
          </div>

          <p className="font-script mt-12 text-3xl text-brass">with love, {SITE.from}</p>
        </div>
      </div>
    </section>
  );
}
