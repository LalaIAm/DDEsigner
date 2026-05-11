"use client";

import { BookOpenIcon, PaletteIcon, SparklesIcon, SunMediumIcon } from "lucide-react";

const loadingRules = [
  {
    title: "Composition guidelines",
    description: "Defining card framing, symbolic hierarchy, focal distance, and negative space.",
    icon: SparklesIcon,
  },
  {
    title: "Lighting system",
    description: "Translating mood into repeatable illumination for every generated image.",
    icon: SunMediumIcon,
  },
  {
    title: "Color harmonies",
    description: "Balancing primary, accent, shadow, and highlight tones for deck cohesion.",
    icon: PaletteIcon,
  },
];

export function StyleBibleLoading({ className }: { className?: string }) {
  return (
    <section className={className}>
      <div className="rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-5 shadow-[0_18px_64px_rgba(0,0,0,0.28)]">
        <div className="flex items-start gap-4">
          <div className="grid size-12 shrink-0 place-items-center rounded-[4px] border border-[#D4A373]/35 bg-[#D4A373]/12 text-[#D4A373]">
            <BookOpenIcon className="size-6 animate-pulse" />
          </div>
          <div>
            <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#D4A373]">
              Style Bible Generator
            </p>
            <h3 className="mt-1 font-[var(--font-heading)] text-3xl leading-8 tracking-[-0.02em] text-[#F3F0EA]">
              Creating visual rules for consistency.
            </h3>
            <p className="mt-2 font-[var(--font-body)] text-sm leading-6 text-[#8E8A97]">
              Usually 1-2 minutes. The preview updates as the creative system takes shape.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3">
          {loadingRules.map(({ description, icon: Icon, title }) => (
            <div key={title} className="rounded-[16px] border border-[#2A2830] bg-[#121113]/55 p-4">
              <div className="flex items-center gap-2 text-[#D4A373]">
                <Icon className="size-4" />
                <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em]">
                  {title}
                </p>
              </div>
              <p className="mt-2 font-[var(--font-body)] text-sm leading-6 text-[#CFC8BE]">
                {description}
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#1B1A1F]">
                <div className="dd-skeleton h-full w-2/3 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
