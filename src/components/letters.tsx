"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { CHAPTERS } from "@/data/story";
import { sizeOf } from "@/data/sizes";

type Item = { kind: "photo" | "video"; src: string; poster?: string; alt: string };

function itemsOf(c: (typeof CHAPTERS)[number]): Item[] {
  if (!c.media) return [];
  const photos: Item[] = c.media.photos.map((src, i) => ({ kind: "photo", src, alt: `${c.title}, photo ${i + 1}` }));
  const v = c.media.video;
  return v ? [...photos, { kind: "video", src: v.src, poster: v.poster, alt: `${c.title}, video` }] : photos;
}

export function Letters() {
  const all = CHAPTERS.flatMap(itemsOf);
  const [open, setOpen] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const show = (i: number) => {
    lastFocus.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = useCallback(() => setOpen(null), []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + all.length) % all.length)), [all.length]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open !== null && !d.open) d.showModal();
    if (open === null && d.open) {
      d.close();
      lastFocus.current?.focus();
    }
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const starts = CHAPTERS.map((_, i) => CHAPTERS.slice(0, i).reduce((n, c) => n + itemsOf(c).length, 0));
  const cur = open !== null ? all[open] : null;

  return (
    <section id="letters" className="relative mx-auto max-w-5xl px-5 py-20 md:py-28">
      <div aria-hidden="true" className="absolute bottom-0 left-5 top-0 hidden w-px bg-gradient-to-b from-transparent via-brass/40 to-transparent md:block" />
      {CHAPTERS.map((c, ci) => {
        const items = itemsOf(c);
        const start = starts[ci];
        return (
          <article key={c.id} className="relative mb-24 md:mb-32 md:pl-16">
            <span aria-hidden="true" className="absolute left-[14px] top-3 hidden h-3 w-3 rounded-full border border-brass bg-ink md:block" />
            <p className="font-script text-5xl text-rose md:text-6xl">{c.date}</p>
            <h2 className="font-display mt-1 text-4xl font-medium italic leading-tight text-paper md:text-6xl">{c.title}</h2>
            <p className="mt-5 max-w-2xl text-xl leading-relaxed text-paper/80">{c.text}</p>

            {items.length > 0 && (
              <ul className="mt-10 columns-2 gap-3 md:columns-3 md:gap-4">
                {items.map((it, i) => {
                  const [w, h] = sizeOf(it.kind === "video" ? it.poster! : it.src);
                  const img = it.kind === "video" ? it.poster! : it.src;
                  return (
                    <li key={it.src} className="mb-3 break-inside-avoid md:mb-4">
                      <button
                        onClick={() => show(start + i)}
                        className="group relative block w-full overflow-hidden rounded-sm border border-brass/30 bg-mahogany"
                        aria-label={it.kind === "video" ? `Play video: ${it.alt}` : `Open photo: ${it.alt}`}
                      >
                        <Image
                          src={img}
                          alt={it.alt}
                          width={w}
                          height={h}
                          sizes="(min-width: 768px) 300px, 45vw"
                          loading="lazy"
                          className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        {it.kind === "video" && (
                          <span className="absolute inset-0 flex items-center justify-center bg-ink/30">
                            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-paper/70 bg-ink/60 text-paper">
                              <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
                            </span>
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </article>
        );
      })}

      <dialog
        ref={dialogRef}
        onClose={close}
        onClick={(e) => e.target === dialogRef.current && close()}
        aria-label="Photo viewer"
        className="m-auto h-[100dvh] max-h-none w-screen max-w-none bg-transparent p-0 backdrop:bg-ink/95"
      >
        {cur && (
          <div className="flex h-full w-full items-center justify-center p-3 md:p-10" onClick={(e) => e.target === e.currentTarget && close()}>
            {cur.kind === "video" ? (
              <video key={cur.src} src={cur.src} poster={cur.poster} controls autoPlay playsInline className="max-h-full max-w-full rounded-sm" />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img key={cur.src} src={cur.src} alt={cur.alt} className="max-h-full max-w-full rounded-sm object-contain" />
            )}
            <button onClick={close} aria-label="Close" className="absolute right-3 top-3 flex h-12 w-12 items-center justify-center rounded-full bg-mahogany text-2xl text-paper">×</button>
            <button onClick={() => step(-1)} aria-label="Previous" className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-mahogany/90 text-2xl text-paper md:left-6">‹</button>
            <button onClick={() => step(1)} aria-label="Next" className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-mahogany/90 text-2xl text-paper md:right-6">›</button>
          </div>
        )}
      </dialog>
    </section>
  );
}
