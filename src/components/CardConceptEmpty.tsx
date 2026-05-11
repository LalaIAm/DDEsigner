"use client";

import { BookOpenIcon, BrushIcon, ClockIcon, WandSparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

const conceptDirections = [
  "Moonlit botanical tarot with antique gold linework",
  "Regal shadow-work deck with velvet textures",
  "Desert astrology cards with sacred geometry",
];

const artDirections = ["Painted", "Illustrated", "Photographic cinematic"];

export function CardConceptEmpty({
  onStart,
  title = "No card concepts yet.",
}: {
  onStart?: () => void;
  title?: string;
}) {
  return (
    <section className="grid min-h-[28rem] place-items-center rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-8 text-center shadow-[0_18px_64px_rgba(0,0,0,0.28)]">
      <div className="max-w-3xl">
        <div className="mx-auto grid size-20 place-items-center rounded-full border border-[#D4A373]/35 bg-[#121113]/65 text-[#D4A373] shadow-[0_0_36px_rgba(212,163,115,0.14)]">
          <BookOpenIcon className="size-9" />
        </div>
        <h3 className="mt-6 font-[var(--font-heading)] text-4xl leading-10 tracking-[-0.02em] text-[#F3F0EA]">
          {title}
        </h3>
        <p className="mx-auto mt-4 max-w-xl font-[var(--font-body)] text-base leading-7 text-[#CFC8BE]">
          Start with a Style Bible, then Deck Designer drafts card concepts before image generation
          begins. First concept previews usually appear in 2-4 minutes.
        </p>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <div className="rounded-[18px] border border-[#2A2830] bg-[#121113]/55 p-4 text-left">
            <div className="flex items-center gap-2 text-[#D4A373]">
              <WandSparklesIcon className="size-4" />
              <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em]">
                Example concepts
              </p>
            </div>
            <ul className="mt-3 grid gap-2">
              {conceptDirections.map((concept) => (
                <li
                  key={concept}
                  className="font-[var(--font-body)] text-sm leading-6 text-[#CFC8BE]"
                >
                  {concept}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[18px] border border-[#2A2830] bg-[#121113]/55 p-4 text-left">
            <div className="flex items-center gap-2 text-[#D4A373]">
              <BrushIcon className="size-4" />
              <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em]">
                Strong art directions
              </p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {artDirections.map((direction) => (
                <span
                  key={direction}
                  className="rounded-full border border-[#2A2830] bg-[#1B1A1F] px-3 py-2 font-[var(--font-body)] text-xs text-[#CFC8BE]"
                >
                  {direction}
                </span>
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 font-[var(--font-body)] text-xs text-[#8E8A97]">
              <ClockIcon className="size-4 text-[#D4A373]" />
              Full deck generation can continue in the background.
            </p>
          </div>
        </div>

        <Button className="mt-8" variant="accent" size="lg" onClick={onStart}>
          <WandSparklesIcon data-icon="inline-start" />
          Generate card concepts
        </Button>
      </div>
    </section>
  );
}
