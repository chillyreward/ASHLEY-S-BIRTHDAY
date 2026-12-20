import { Hero } from "@/components/hero";
import { Story } from "@/components/story";
import { Wishes } from "@/components/wishes";
import { Letter } from "@/components/letter";
import { Countdown } from "@/components/countdown";

export default function Home() {
  return (
    <main>
      <Hero />
      <Story />
      <Wishes />
      <Letter />
      <Countdown />
      <footer className="bg-espresso pb-10 text-center text-xs tracking-[0.2em] text-parchment/40">
        MADE FOR ASHLEY · 2026
      </footer>
    </main>
  );
}
