"use client";

import { LoaderCircleIcon, SparklesIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type LoadingCardProps = {
  className?: string;
  progress?: number;
  repairAttempt?: number;
  stage?: "queued" | "generating" | "evaluating" | "regenerating" | "repairing";
  title?: string;
  subtitle?: string;
  onClick?: () => void;
  onPreview?: () => void;
};

export function LoadingCard({
  className,
  onClick,
  onPreview,
  progress = 18,
  repairAttempt = 0,
  stage = "generating",
  subtitle = "Rendering artwork",
  title = "Card in progress",
}: LoadingCardProps) {
  const boundedProgress = Math.max(0, Math.min(progress, 100));
  const stageLabel =
    stage === "evaluating"
      ? "Quality evaluation"
      : stage === "repairing"
        ? "Repair loop improving"
        : stage === "regenerating"
          ? "Regenerating artwork"
          : stage === "queued"
            ? "Queued for generation"
            : "Rendering artwork";

  return (
    <article
      aria-label={`${title}. ${stageLabel}. ${boundedProgress}% complete. Press Enter to select or preview intermediate result.`}
      aria-busy="true"
      onClick={onClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick?.();
          onPreview?.();
        }
      }}
      role={onClick || onPreview ? "button" : undefined}
      tabIndex={onClick || onPreview ? 0 : undefined}
      className={cn(
        "dd-focus-ring group relative aspect-[3/5] overflow-hidden rounded-[18px] border border-[#2A2830] bg-[#1B1A1F] p-3 shadow-[0_16px_48px_rgba(0,0,0,0.36)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A373]/50 hover:shadow-[0_20px_64px_rgba(0,0,0,0.5),0_0_34px_rgba(212,163,115,0.12)]",
        onClick && "cursor-pointer",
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
              {stageLabel}
            </span>
          </div>
          <div className="dd-skeleton h-7 w-4/5 rounded-[4px]" />
          <div className="dd-skeleton mt-3 h-4 w-2/3 rounded-[4px]" />
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#121113]">
            <div
              className="h-full rounded-full bg-[#D4A373] shadow-[0_0_18px_rgba(212,163,115,0.35)] transition-all duration-500"
              style={{ width: `${boundedProgress}%` }}
            />
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 font-[var(--font-body)] text-[10px] text-[#8E8A97]">
            <span>{subtitle}</span>
            <span>{boundedProgress}%</span>
          </div>
          <p className="sr-only">{title}</p>
        </div>
      </div>

      <div className="absolute inset-x-3 bottom-3 translate-y-4 rounded-[12px] border border-[#D4A373]/28 bg-[#121113]/88 p-3 opacity-0 shadow-[0_16px_40px_rgba(0,0,0,0.42)] backdrop-blur-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
        <p className="font-[var(--font-body)] text-xs leading-5 text-[#CFC8BE]">
          {stage === "repairing" || stage === "regenerating"
            ? `Repair pass ${Math.max(repairAttempt, 1)} is refining weak details before final artwork is accepted.`
            : "Peek: composition and lighting are being checked before this card is finalized."}
        </p>
        {onPreview && (
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onPreview();
            }}
            className="mt-2 font-[var(--font-body)] text-xs text-[#D4A373] underline-offset-4 hover:underline"
          >
            Preview intermediate result
          </button>
        )}
      </div>
    </article>
  );
}
