import { WISHES } from "@/data/story";

export function Wishes() {
  return (
    <section className="bg-mahogany px-5 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-5xl font-medium italic text-paper md:text-7xl">What I wish for us</h2>
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {WISHES.map((w) => (
            <li key={w.id} className="relative border border-brass/40 bg-ink/50 p-8 md:p-10">
              <span aria-hidden="true" className="absolute -top-px left-8 h-6 w-3 bg-rose" style={{ clipPath: "polygon(0 0,100% 0,100% 100%,50% 70%,0 100%)" }} />
              <h3 className="font-display text-3xl italic text-brass">{w.title}</h3>
              <p className="mt-3 text-xl text-paper/80">{w.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
