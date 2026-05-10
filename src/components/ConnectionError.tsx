"use client";

import { RefreshCcwIcon, WifiOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ConnectionErrorProps = {
  className?: string;
  message?: string;
  title?: string;
  onRetry?: () => void;
};

export function ConnectionError({
  className,
  message = "Deck Designer cannot reach the network right now. Local edits remain visible, but sync, generation, exports, and billing checks may be delayed.",
  onRetry,
  title = "Connection interrupted",
}: ConnectionErrorProps) {
  return (
    <section
      role="status"
      className={cn(
        "rounded-[24px] border border-[#C28B47]/50 bg-[#C28B47]/12 p-4 shadow-[0_14px_48px_rgba(0,0,0,0.28)] transition-all duration-200",
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="grid size-10 shrink-0 place-items-center rounded-[4px] border border-[#C28B47]/50 bg-[#121113]/55 text-[#E3C18F]">
            <WifiOffIcon className="size-5" />
          </div>
          <div>
            <h3 className="font-[var(--font-heading)] text-xl leading-6 tracking-[-0.02em] text-[#F3F0EA]">
              {title}
            </h3>
            <p className="mt-1 font-[var(--font-body)] text-sm leading-6 text-[#CFC8BE]">
              {message}
            </p>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={onRetry ?? (() => window.location.reload())}>
          <RefreshCcwIcon data-icon="inline-start" />
          Retry
        </Button>
      </div>
    </section>
  );
}
