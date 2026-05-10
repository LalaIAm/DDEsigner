"use client";

import { LoaderCircleIcon, SparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type LoadingCardProps = {
  className?: string;
  title?: string;
  subtitle?: string;
};

export function LoadingCard({
  className,
  subtitle = "Rendering artwork",
  title = "Card in progress",
}: LoadingCardProps) {
  return (
    <article
      aria-busy="true"
      className={cn(
        "group relative aspect-[3/5] overflow-hidden rounded-[18px] border border-[#2A2830] bg-[#1B1A1F] p-3 shadow-[0_16px_48px_rgba(0,0,0,0.36)] transition-all duration-200 hover:-translate-y-1 hover:border-[#D4A373]/50",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(212,163,115,0.14),transparent_34%),linear-gradient(145deg,rgba(75,63,114,0.36),rgba(18,17,19,0.84)_54%,rgba(27,26,31,1))]" />
      <div className="absolute inset-3 rounded-[14px] border border-[#F3F0EA]/10" />

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center justify-between gap-3">
          <div className="dd-skeleton h-4 w-10 rounded-full border border-[#2A2830]" />
          <div className="dd-skeleton h-6 w-20 rounded-full border border-[#2A2830]" />
        </div>

        <div className="mx-auto grid size-20 place-items-center rounded-full border border-[#D4A373]/30 bg-[#121113]/50 text-[#D4A373] shadow-[0_0_30px_rgba(212,163,115,0.12)]">
          <LoaderCircleIcon className="size-8 animate-spin" />
        </div>

        <div>
          <div className="mb-3 flex items-center gap-2 text-[#D4A373]">
            <SparklesIcon className="size-4" />
            <span className="font-[var(--font-body)] text-[10px] uppercase tracking-[0.16em]">
              {subtitle}
            </span>
          </div>
          <div className="dd-skeleton h-7 w-4/5 rounded-[4px]" />
          <div className="dd-skeleton mt-3 h-4 w-2/3 rounded-[4px]" />
          <p className="sr-only">{title}</p>
        </div>
      </div>
    </article>
  );
}
