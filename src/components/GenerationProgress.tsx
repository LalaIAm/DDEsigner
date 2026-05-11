"use client";

import { CheckCircle2Icon, LoaderCircleIcon, XCircleIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type GenerationStepStatus = "complete" | "running" | "pending" | "failed";

export type GenerationStep = {
  label: string;
  description?: string;
  status: GenerationStepStatus;
};

const statusClasses: Record<GenerationStepStatus, string> = {
  complete: "border-[#7C9A7E] bg-[#7C9A7E] text-[#121113]",
  running: "border-[#D4A373] bg-[#D4A373]/16 text-[#D4A373]",
  pending: "border-[#2A2830] bg-[#1B1A1F] text-[#8E8A97]",
  failed: "border-[#A64D5E] bg-[#A64D5E]/16 text-[#E2A8B4]",
};

function StatusIcon({ status }: { status: GenerationStepStatus }) {
  if (status === "complete") {
    return <CheckCircle2Icon className="size-4" />;
  }

  if (status === "failed") {
    return <XCircleIcon className="size-4" />;
  }

  if (status === "running") {
    return <LoaderCircleIcon className="size-4 animate-spin" />;
  }

  return <span className="size-2 rounded-full bg-current" />;
}

export function GenerationProgress({
  activeCount,
  estimatedTimeRemaining,
  progress,
  repairedCount,
  steps,
}: {
  activeCount?: number;
  estimatedTimeRemaining?: string;
  progress: number;
  repairedCount?: number;
  steps: GenerationStep[];
}) {
  const boundedProgress = Math.max(0, Math.min(progress, 100));

  return (
    <section className="rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-5 shadow-[0_18px_64px_rgba(0,0,0,0.28)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#D4A373]">
            AI Creation Status
          </p>
          <h3 className="mt-1 font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
            {boundedProgress}% complete
          </h3>
        </div>
        <LoaderCircleIcon className="size-6 animate-spin text-[#D4A373]" />
      </div>

      <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#121113]">
        <div
          className="h-full rounded-full bg-[#D4A373] shadow-[0_0_24px_rgba(212,163,115,0.35)] transition-all duration-500"
          style={{ width: `${boundedProgress}%` }}
        />
      </div>

      {(estimatedTimeRemaining ||
        typeof activeCount === "number" ||
        typeof repairedCount === "number") && (
        <div className="mt-4 grid gap-2 rounded-[16px] border border-[#2A2830] bg-[#121113]/55 p-3 font-[var(--font-body)] text-xs text-[#8E8A97]">
          {typeof activeCount === "number" && (
            <div className="flex items-center justify-between gap-3">
              <span>Active queue</span>
              <span className="text-[#F3F0EA]">{activeCount} cards</span>
            </div>
          )}
          {estimatedTimeRemaining && (
            <div className="flex items-center justify-between gap-3">
              <span>Estimated remaining</span>
              <span className="text-[#D4A373]">{estimatedTimeRemaining}</span>
            </div>
          )}
          {typeof repairedCount === "number" && (
            <div className="flex items-center justify-between gap-3">
              <span>Quality repairs</span>
              <span className="text-[#BFD5C0]">{repairedCount} improved</span>
            </div>
          )}
        </div>
      )}

      <ol className="mt-5 grid gap-3">
        {steps.map((step) => (
          <li key={step.label} className="flex items-start gap-3">
            <span
              className={cn(
                "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[4px] border",
                statusClasses[step.status],
              )}
            >
              <StatusIcon status={step.status} />
            </span>
            <span>
              <span className="block font-[var(--font-body)] text-sm text-[#F3F0EA]">
                {step.label}
              </span>
              {step.description && (
                <span className="block font-[var(--font-body)] text-xs leading-5 text-[#8E8A97]">
                  {step.description}
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
