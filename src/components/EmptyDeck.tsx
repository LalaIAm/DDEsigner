"use client";

import { BookOpenIcon, PlusCircleIcon, SparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type EmptyDeckProps = {
  className?: string;
  onCreate?: () => void;
};

export function EmptyDeck({ className, onCreate }: EmptyDeckProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-[#2A2830] bg-[#1B1A1F] p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.42)] transition-all duration-200 md:p-12",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(75,63,114,0.38),transparent_36%),radial-gradient(circle_at_50%_100%,rgba(212,163,115,0.12),transparent_32%)]" />
      <div className="relative mx-auto flex max-w-2xl flex-col items-center">
        <div className="grid size-20 place-items-center rounded-full border border-[#D4A373]/35 bg-[#121113]/65 text-[#D4A373] shadow-[0_0_36px_rgba(212,163,115,0.16)]">
          <BookOpenIcon className="size-9" />
        </div>
        <div className="mt-6 flex items-center gap-2 font-[var(--font-body)] text-xs uppercase tracking-[0.16em] text-[#D4A373]">
          <SparklesIcon className="size-4" />
          Empty deck library
        </div>
        <h2 className="mt-3 font-[var(--font-heading)] text-4xl leading-10 tracking-[-0.02em] text-[#F3F0EA] md:text-5xl md:leading-[52px]">
          Begin your first cinematic tarot deck.
        </h2>
        <p className="mt-4 max-w-xl font-[var(--font-body)] text-base leading-7 text-[#CFC8BE]">
          Create a Style Bible, generate a first card concept, and build a reusable visual system
          from a single deck idea.
        </p>
        <Button className="mt-8" variant="accent" size="lg" onClick={onCreate}>
          <PlusCircleIcon data-icon="inline-start" />
          Start creating
        </Button>
      </div>
    </section>
  );
}
