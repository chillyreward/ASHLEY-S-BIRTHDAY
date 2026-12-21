import { Hero } from "@/components/hero";
import { Letters } from "@/components/letters";
import { Wishes } from "@/components/wishes";
import { Letter } from "@/components/letter";
import { Countdown } from "@/components/countdown";

export default function Home() {
  return (
    <main>
      <Hero />
      <Letters />
      <Wishes />
      <Letter />
      <Countdown />
      <footer className="py-10 text-center text-sm text-paper/50">Made for Ashley, 2026</footer>
    </main>
  );
}
