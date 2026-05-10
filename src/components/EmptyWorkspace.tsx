"use client";

import { GalleryVerticalEndIcon, PlusCircleIcon, WandSparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type EmptyWorkspaceProps = {
  className?: string;
  actionLabel?: string;
  description?: string;
  title?: string;
  onAction?: () => void;
};

export function EmptyWorkspace({
  actionLabel = "Generate cards",
  className,
  description = "This workspace is ready, but there are no card concepts to review yet. Start generation to populate the deck grid.",
  onAction,
  title = "No cards in this workspace yet.",
}: EmptyWorkspaceProps) {
  return (
    <section
      className={cn(
        "grid min-h-[28rem] place-items-center rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-8 text-center shadow-[inset_0_1px_0_rgba(243,240,234,0.04)] transition-all duration-200",
        className,
      )}
    >
      <div className="max-w-xl">
        <div className="mx-auto grid size-20 place-items-center rounded-full border border-[#D4A373]/35 bg-[#121113]/65 text-[#D4A373] shadow-[0_0_36px_rgba(212,163,115,0.14)]">
          <GalleryVerticalEndIcon className="size-9" />
        </div>
        <div className="mt-6 flex items-center justify-center gap-2 font-[var(--font-body)] text-xs uppercase tracking-[0.16em] text-[#D4A373]">
          <WandSparklesIcon className="size-4" />
          Empty workspace
        </div>
        <h3 className="mt-3 font-[var(--font-heading)] text-4xl leading-10 tracking-[-0.02em] text-[#F3F0EA]">
          {title}
        </h3>
        <p className="mt-4 font-[var(--font-body)] text-base leading-7 text-[#CFC8BE]">
          {description}
        </p>
        <Button className="mt-7" variant="accent" onClick={onAction}>
          <PlusCircleIcon data-icon="inline-start" />
          {actionLabel}
        </Button>
      </div>
    </section>
  );
}
