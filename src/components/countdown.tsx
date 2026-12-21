"use client";

import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { SITE } from "@/data/story";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

export function Countdown() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const target = new Date(SITE.newYear).getTime();
    const tick = () => setLeft(target - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const done = left !== null && left <= 0;
  const t = parts(left ?? 0);

  function celebrate() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const colors = ["#c9a063", "#b9806a", "#e9d8bc", "#7a2b24"];
    confetti({ particleCount: 110, spread: 80, origin: { y: 0.7 }, colors });
  }

  return (
    <section className="bg-mahogany px-5 py-24 text-center md:py-32">
      <div className="mx-auto max-w-3xl">
        <h2 className="font-display text-5xl italic text-paper md:text-7xl">
          {done ? "Happy New Year, Ashley." : "Until the new year"}
        </h2>
        {!done && (
          <div className="mt-12 grid grid-cols-4 gap-3" role="timer" aria-label="Countdown to New Year">
            {([["days", t.d], ["hours", t.h], ["minutes", t.m], ["seconds", t.s]] as const).map(([l, n]) => (
              <div key={l} className="border border-brass/40 bg-ink/50 px-1 py-6">
                <p className="font-display text-4xl tabular-nums text-paper md:text-6xl">{left === null ? "--" : String(n).padStart(2, "0")}</p>
                <p className="mt-1 text-sm text-brass">{l}</p>
              </div>
            ))}
          </div>
        )}
        <button
          onClick={celebrate}
          className="mt-12 min-h-[48px] rounded-full bg-brass px-9 text-lg font-semibold text-ink transition-colors hover:bg-paper"
        >
          Make a wish
        </button>
      </div>
    </section>
  );
}
