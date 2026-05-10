"use client";

import { AlertTriangleIcon, RefreshCcwIcon, WandSparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type GenerationErrorProps = {
  className?: string;
  details?: string;
  retryLabel?: string;
  title?: string;
  onRetry?: () => void;
};

export function GenerationError({
  className,
  details = "The AI generation pipeline could not complete this step. Review the prompt or retry with the current Style Bible.",
  onRetry,
  retryLabel = "Retry generation",
  title = "Generation needs attention",
}: GenerationErrorProps) {
  return (
    <section
      role="alert"
      className={cn(
        "rounded-[24px] border border-[#A64D5E]/55 bg-[#A64D5E]/12 p-5 shadow-[0_18px_64px_rgba(0,0,0,0.3),0_0_28px_rgba(166,77,94,0.12)] transition-all duration-200",
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-4">
          <div className="grid size-11 shrink-0 place-items-center rounded-[4px] border border-[#A64D5E]/60 bg-[#121113]/55 text-[#E2A8B4]">
            <AlertTriangleIcon className="size-5" />
          </div>
          <div>
            <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#E2A8B4]">
              AI generation error
            </p>
            <h3 className="mt-1 font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
              {title}
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-sm leading-6 text-[#CFC8BE]">
              {details}
            </p>
          </div>
        </div>
        <Button variant="destructive" size="sm" onClick={onRetry}>
          {onRetry ? (
            <RefreshCcwIcon data-icon="inline-start" />
          ) : (
            <WandSparklesIcon data-icon="inline-start" />
          )}
          {retryLabel}
        </Button>
      </div>
    </section>
  );
}
