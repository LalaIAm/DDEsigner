"use client";

import { EyeIcon, LoaderCircleIcon, RefreshCcwIcon, SparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type TarotCardStatus = "generated" | "pending" | "failed";

export type TarotCardData = {
  id: string;
  number?: number;
  title: string;
  suit?: string;
  status: TarotCardStatus;
  prompt?: string;
  styleRule?: string;
  quality?: number | null;
};

export type TarotCardProps = {
  card: TarotCardData;
  className?: string;
  dragging?: boolean;
  selected?: boolean;
  showBack?: boolean;
  onClick?: () => void;
  onPreview?: () => void;
  onRegenerate?: () => void;
};

const statusStyles: Record<TarotCardStatus, string> = {
  generated: "border-[#7C9A7E]/50 bg-[#7C9A7E]/14 text-[#BFD5C0]",
  pending: "border-[#C28B47]/50 bg-[#C28B47]/14 text-[#E3C18F]",
  failed: "border-[#A64D5E]/50 bg-[#A64D5E]/14 text-[#E2A8B4]",
};

export function TarotCard({
  card,
  className,
  dragging = false,
  onClick,
  onPreview,
  onRegenerate,
  selected = false,
  showBack = false,
}: TarotCardProps) {
  return (
    <article
      className={cn(
        "group relative aspect-[3/5] overflow-hidden rounded-[18px] border bg-[#1B1A1F] p-3 shadow-[0_16px_48px_rgba(0,0,0,0.36)] transition-all duration-200",
        selected
          ? "border-[#D4A373] shadow-[0_24px_70px_rgba(0,0,0,0.48),0_0_30px_rgba(212,163,115,0.18)]"
          : "border-[#2A2830] hover:-translate-y-1 hover:border-[#6D597A]",
        dragging && "opacity-45",
        className,
      )}
      onClick={onClick}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(212,163,115,0.2),transparent_32%),linear-gradient(145deg,rgba(75,63,114,0.5),rgba(18,17,19,0.8)_52%,rgba(27,26,31,1))]" />
      <div className="absolute inset-3 rounded-[14px] border border-[#F3F0EA]/12" />

      {card.status === "pending" && (
        <div className="absolute inset-0 z-10 grid place-items-center bg-[#121113]/55 backdrop-blur-[1px]">
          <LoaderCircleIcon className="size-7 animate-spin text-[#D4A373]" />
        </div>
      )}

      {showBack ? (
        <div className="relative flex h-full flex-col items-center justify-center text-center">
          <SparklesIcon className="size-12 text-[#D4A373]" />
          <p className="mt-5 max-w-[12rem] font-[var(--font-body)] text-xs leading-5 text-[#CFC8BE]">
            {card.styleRule ?? "Style Bible-aligned card back with cinematic symbolism."}
          </p>
        </div>
      ) : (
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <span className="font-[var(--font-body)] text-[10px] text-[#8E8A97]">
              {card.number ? String(card.number).padStart(2, "0") : "AI"}
            </span>
            <span
              className={cn("rounded-full border px-2 py-1 text-[10px]", statusStyles[card.status])}
            >
              {card.status}
            </span>
          </div>

          <div className="mx-auto grid size-16 place-items-center rounded-full border border-[#D4A373]/35 bg-[#121113]/45 text-[#D4A373]">
            <SparklesIcon className="size-8" />
          </div>

          <div>
            <p className="font-[var(--font-body)] text-[10px] uppercase tracking-[0.16em] text-[#8E8A97]">
              {card.suit ?? "Tarot"}
            </p>
            <h3 className="mt-1 font-[var(--font-heading)] text-xl leading-6 tracking-[-0.02em] text-[#F3F0EA]">
              {card.title}
            </h3>
            {card.quality && (
              <p className="mt-2 font-[var(--font-body)] text-[10px] text-[#D4A373]">
                {card.quality}% quality
              </p>
            )}
          </div>
        </div>
      )}

      <div className="absolute inset-x-3 bottom-3 z-20 flex translate-y-4 justify-end gap-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
        {onPreview && (
          <Button
            size="icon-xs"
            variant="secondary"
            onClick={(event) => {
              event.stopPropagation();
              onPreview();
            }}
          >
            <EyeIcon />
          </Button>
        )}
        {onRegenerate && (
          <Button
            size="icon-xs"
            variant="accent"
            onClick={(event) => {
              event.stopPropagation();
              onRegenerate();
            }}
          >
            <RefreshCcwIcon />
          </Button>
        )}
      </div>
    </article>
  );
}
