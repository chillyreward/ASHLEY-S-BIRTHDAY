import { LETTER } from "@/data/story";

export function Letter() {
  return (
    <section className="px-5 py-24 md:py-36">
      <article className="mx-auto max-w-2xl bg-paper px-7 py-14 text-ink shadow-[0_30px_80px_rgba(0,0,0,.6)] md:px-16 md:py-20">
        <p className="font-script text-5xl text-sepia md:text-6xl">{LETTER.salutation}</p>
        <div className="mt-8 space-y-6 text-[1.28rem] leading-[1.7] text-ink/90">
          {LETTER.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <p className="font-script mt-12 text-4xl text-sepia md:text-5xl">{LETTER.signOff}</p>
      </article>
    </section>
  );
}
