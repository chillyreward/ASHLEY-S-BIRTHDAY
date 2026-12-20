import { CHAPTERS } from "@/data/story";
import { ChapterBlock } from "./chapter";

export function Story() {
  return (
    <section id="story" className="relative bg-bark py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <div className="mb-16 max-w-xl">
          <p className="eyebrow">The story so far</p>
          <h2 className="font-display mt-3 text-4xl leading-tight md:text-6xl">
            Six months, <em className="text-gold">a few of my favourites.</em>
          </h2>
        </div>
        <div className="space-y-24 md:space-y-32">
          {CHAPTERS.map((c, i) => (
            <ChapterBlock key={c.id} c={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
