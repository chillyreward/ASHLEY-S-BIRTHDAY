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
    const colors = ["#e3bd7a", "#c98a4b", "#f2e6d1", "#8a2a3a"];
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.7 }, colors });
    setTimeout(() => confetti({ particleCount: 80, angle: 60, spread: 60, origin: { x: 0, y: 0.8 }, colors }), 250);
    setTimeout(() => confetti({ particleCount: 80, angle: 120, spread: 60, origin: { x: 1, y: 0.8 }, colors }), 400);
  }

  return (
    <section className="relative overflow-hidden bg-espresso py-24 text-center md:py-32">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,138,75,0.25),transparent_60%)]" />
      <div className="relative mx-auto max-w-3xl px-6">
        <p className="eyebrow">Jan 1 · 2027</p>
        <h2 className="font-display mt-3 text-4xl md:text-6xl">
          {done ? "Happy New Year, Ashley." : <>Until the <em className="text-gold">new year</em></>}
        </h2>

        {!done && (
          <div className="mt-10 grid grid-cols-4 gap-3" role="timer" aria-label="Countdown to New Year">
            {([["Days", t.d], ["Hours", t.h], ["Minutes", t.m], ["Seconds", t.s]] as const).map(([l, n]) => (
              <div key={l} className="rounded-2xl border border-gold/25 bg-bark/60 px-2 py-5">
                <p className="font-display text-4xl tabular-nums [font-variant-numeric:lining-nums_tabular-nums] md:text-6xl">{left === null ? "--" : String(n).padStart(2, "0")}</p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-gold/80">{l}</p>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={celebrate}
          className="mt-10 rounded-full bg-gold px-8 py-3.5 text-sm font-semibold tracking-wide text-espresso transition-colors hover:bg-parchment"
        >
          Make a wish ✦
        </button>
      </div>
    </section>
  );
}
