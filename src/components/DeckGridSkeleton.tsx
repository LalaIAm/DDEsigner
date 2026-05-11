"use client";

import { SparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type SkeletonCardProps = {
  compact?: boolean;
  label?: string;
};

function SkeletonCard({ compact = false, label }: SkeletonCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[14px] border border-[#2A2830] bg-[#1B1A1F] shadow-[0_12px_36px_rgba(0,0,0,0.28)]",
        compact ? "aspect-[3/5]" : "aspect-[3/5] min-h-28",
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(212,163,115,0.12),transparent_34%),linear-gradient(145deg,rgba(75,63,114,0.28),rgba(18,17,19,0.85))]" />
      <div className="absolute inset-3 rounded-[10px] border border-[#F3F0EA]/10" />
      <div className="relative flex h-full flex-col justify-between p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="dd-skeleton h-3 w-8 rounded-full" />
          <div className="dd-skeleton h-4 w-12 rounded-full" />
        </div>
        <div className="mx-auto grid size-10 place-items-center rounded-full border border-[#D4A373]/25 bg-[#121113]/55 text-[#D4A373]">
          <SparklesIcon className="size-5" />
        </div>
        <div>
          <div className="dd-skeleton h-3 w-2/3 rounded-[4px]" />
          <div className="dd-skeleton mt-2 h-5 w-5/6 rounded-[4px]" />
          {label && (
            <p className="mt-2 truncate font-[var(--font-body)] text-[10px] uppercase tracking-[0.14em] text-[#8E8A97]">
              {label}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export function DeckGridSkeleton({ className }: { className?: string }) {
  const suits = ["Wands", "Cups", "Swords", "Pentacles"];

  return (
    <section
      aria-busy="true"
      className={cn(
        "rounded-[24px] border border-[#2A2830] bg-[#121113]/70 p-5 shadow-[inset_0_1px_0_rgba(243,240,234,0.04)]",
        className,
      )}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.16em] text-[#D4A373]">
            Building tarot structure
          </p>
          <h3 className="mt-1 font-[var(--font-heading)] text-3xl leading-8 tracking-[-0.02em] text-[#F3F0EA]">
            Preparing Major Arcana and four suits.
          </h3>
        </div>
        <p className="font-[var(--font-body)] text-xs leading-5 text-[#8E8A97]">
          Estimated first preview: 2-4 minutes
        </p>
      </div>

      <div className="mt-6 grid gap-5">
        <section>
          <p className="mb-3 font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#8E8A97]">
            Major Arcana / 3-row layout
          </p>
          <div className="grid grid-cols-4 gap-3 md:grid-cols-8">
            {Array.from({ length: 22 }, (_, index) => (
              <SkeletonCard
                key={`major-${index}`}
                compact
                label={index < 3 ? "major" : undefined}
              />
            ))}
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-4">
          {suits.map((suit) => (
            <div key={suit}>
              <p className="mb-3 font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#8E8A97]">
                {suit}
              </p>
              <div className="grid grid-cols-4 gap-3 xl:grid-cols-2 2xl:grid-cols-3">
                {Array.from({ length: 14 }, (_, index) => (
                  <SkeletonCard key={`${suit}-${index}`} compact />
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </section>
  );
}
