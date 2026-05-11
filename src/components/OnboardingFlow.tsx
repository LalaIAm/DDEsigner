"use client";

import { useMemo, useState } from "react";
import {
  BookOpenIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  CompassIcon,
  EyeIcon,
  HelpCircleIcon,
  Layers3Icon,
  SparklesIcon,
  WandSparklesIcon,
  XIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type OnboardingExample = {
  title: string;
  concept: string;
  moods: string[];
  artStyle: string;
  palette: string;
  lighting: string;
  styleNotes: string;
  symbolism: string;
  avoid: string;
};

export type OnboardingFlowProps = {
  className?: string;
  onComplete: () => void;
  onSkip: () => void;
  onUseExample?: (example: OnboardingExample) => void;
};

const examples: OnboardingExample[] = [
  {
    title: "Moon Garden Oracle",
    concept:
      "A tarot deck for intuitive coaches and moon-circle facilitators, blending night-blooming flowers, lunar phases, and gentle transformation.",
    moods: ["Mystical", "Botanical", "Dreamlike"],
    artStyle: "Painted",
    palette: "Moonlit indigo and gold",
    lighting: "Moonlit rim lighting",
    styleNotes: "Cinematic candlelight, velvet shadows, botanical borders, soft gold linework.",
    symbolism: "Crescent moons, jasmine, keys, mirrors, moths, roots, and bowls of water.",
    avoid: "No neon colors, crowded scenes, harsh horror imagery, or busy typography.",
  },
  {
    title: "The Sovereign Shadow Deck",
    concept:
      "A dramatic self-discovery deck for spiritual entrepreneurs working with shadow integration, confidence, and ritual leadership.",
    moods: ["Shadowy", "Regal", "Ancient"],
    artStyle: "Illustrated",
    palette: "Velvet plum and candlelight",
    lighting: "Dramatic chiaroscuro",
    styleNotes:
      "Editorial composition, theatrical lighting, antique metals, refined negative space.",
    symbolism: "Crowns, veils, obsidian mirrors, keys, columns, candles, and threshold doors.",
    avoid: "No gore, no cartoon style, no modern office props, and no low-contrast details.",
  },
  {
    title: "Desert Star Tarot",
    concept:
      "A warm cinematic deck for indie creators drawn to astrology, desert landscapes, sacred geometry, and grounded creative renewal.",
    moods: ["Celestial", "Ancient", "Romantic"],
    artStyle: "Photographic",
    palette: "Ivory parchment and ink",
    lighting: "Golden-hour warmth",
    styleNotes: "Golden-hour lighting, film grain, carved symbols, and sparse ceremonial staging.",
    symbolism: "Stars, sand, sun disks, clay vessels, constellations, arches, and gold thread.",
    avoid: "No sci-fi costumes, no glossy plastic, no oversaturated skies, and no clutter.",
  },
];

const steps = [
  {
    title: "Start with a creative spark",
    eyebrow: "Step 1",
    icon: CompassIcon,
    body: "You do not need a finished deck brief. A mood, audience, spiritual theme, or visual atmosphere is enough for Deck Designer to begin shaping the concept.",
    timeframe: "You can complete this step in 2-4 minutes.",
  },
  {
    title: "Let the Style Bible hold the deck together",
    eyebrow: "Step 2",
    icon: BookOpenIcon,
    body: "The Style Bible turns your idea into repeatable visual rules: palette, lighting, composition, recurring symbols, and constraints. It helps every generated card feel like it belongs to the same deck.",
    timeframe: "Style Bible generation usually takes 1-2 minutes in the MVP flow.",
  },
  {
    title: "Preview card concepts before full production",
    eyebrow: "Step 3",
    icon: WandSparklesIcon,
    body: "Deck Designer drafts card concepts from the Style Bible before image generation. This gives you a clear creative direction, then prompts can move through quality checks and repair passes.",
    timeframe: "A small concept batch should be ready in a few minutes; full decks take longer.",
  },
  {
    title: "Use the workspace as your production table",
    eyebrow: "Step 4",
    icon: Layers3Icon,
    body: "The workspace gives you a gallery view of every card, statuses for pending or failed generations, prompt editing, regeneration controls, export options, and quality feedback.",
    timeframe: "You can leave and return while generation work continues.",
  },
];

function TooltipTerm({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <span className="group/tooltip relative inline-flex items-center gap-1">
      <span className="border-b border-dotted border-[#D4A373]/65 text-[#F3F0EA]">{children}</span>
      <HelpCircleIcon aria-hidden="true" className="size-3.5 text-[#D4A373]" />
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-64 -translate-x-1/2 rounded-[12px] border border-[#2A2830] bg-[#121113] p-3 text-left font-[var(--font-body)] text-xs leading-5 text-[#CFC8BE] opacity-0 shadow-[0_18px_60px_rgba(0,0,0,0.52)] transition-opacity duration-200 group-hover/tooltip:opacity-100 group-focus-within/tooltip:opacity-100"
      >
        {label}
      </span>
    </span>
  );
}

function ConceptExampleCard({
  example,
  onUseExample,
}: {
  example: OnboardingExample;
  onUseExample?: (example: OnboardingExample) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onUseExample?.(example)}
      className="rounded-[18px] border border-[#2A2830] bg-[#121113]/60 p-4 text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#D4A373]/60 hover:bg-[#D4A373]/10 hover:shadow-[0_18px_48px_rgba(0,0,0,0.34)]"
    >
      <div className="flex items-center gap-2 text-[#D4A373]">
        <SparklesIcon className="size-4" />
        <span className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em]">
          Sample concept
        </span>
      </div>
      <h4 className="mt-2 font-[var(--font-heading)] text-2xl leading-7 tracking-[-0.02em] text-[#F3F0EA]">
        {example.title}
      </h4>
      <p className="mt-2 line-clamp-3 font-[var(--font-body)] text-sm leading-6 text-[#8E8A97]">
        {example.concept}
      </p>
    </button>
  );
}

export function OnboardingFlow({
  className,
  onComplete,
  onSkip,
  onUseExample,
}: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const step = steps[currentStep]!;
  const Icon = step.icon;
  const progress = useMemo(() => ((currentStep + 1) / steps.length) * 100, [currentStep]);

  const goNext = () => {
    if (currentStep === steps.length - 1) {
      onComplete();
      return;
    }

    setCurrentStep((value) => Math.min(value + 1, steps.length - 1));
  };

  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-[28px] border border-[#2A2830] bg-[#1B1A1F] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.46)] transition-all duration-200 md:p-7",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_0%,rgba(75,63,114,0.4),transparent_34%),radial-gradient(circle_at_92%_22%,rgba(212,163,115,0.12),transparent_28%)]" />
      <div className="relative">
        <div className="flex flex-col gap-4 border-b border-[#2A2830] pb-5 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.18em] text-[#D4A373]">
              First-run orientation
            </p>
            <h2 className="mt-2 font-[var(--font-heading)] text-4xl leading-10 tracking-[-0.02em] text-[#F3F0EA] md:text-5xl md:leading-[52px]">
              Build a production-ready deck from a half-formed idea.
            </h2>
            <p className="mt-3 max-w-2xl font-[var(--font-body)] text-sm leading-6 text-[#CFC8BE] md:text-base md:leading-7">
              This short walkthrough explains the creative pipeline without asking you to manage
              technical settings. Skip it any time and start the wizard directly.
            </p>
          </div>
          <Button variant="ghost" size="icon-sm" onClick={onSkip} aria-label="Skip onboarding">
            <XIcon />
          </Button>
        </div>

        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-[#121113]">
          <div
            className="h-full rounded-full bg-[#D4A373] shadow-[0_0_24px_rgba(212,163,115,0.36)] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="rounded-[24px] border border-[#2A2830] bg-[#121113]/58 p-5">
            <div className="flex items-start gap-4">
              <div className="grid size-12 shrink-0 place-items-center rounded-[4px] border border-[#D4A373]/35 bg-[#D4A373]/12 text-[#D4A373]">
                <Icon className="size-6" />
              </div>
              <div>
                <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.16em] text-[#D4A373]">
                  {step.eyebrow}
                </p>
                <h3 className="mt-2 font-[var(--font-heading)] text-3xl leading-8 tracking-[-0.02em] text-[#F3F0EA]">
                  {step.title}
                </h3>
                <p className="mt-3 font-[var(--font-body)] text-base leading-7 text-[#CFC8BE]">
                  {step.body}
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 rounded-[18px] border border-[#2A2830] bg-[#1B1A1F]/72 p-4">
              <div className="flex items-start gap-3">
                <ClockIcon className="mt-1 size-4 shrink-0 text-[#D4A373]" />
                <p className="font-[var(--font-body)] text-sm leading-6 text-[#CFC8BE]">
                  {step.timeframe}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <EyeIcon className="mt-1 size-4 shrink-0 text-[#D4A373]" />
                <p className="font-[var(--font-body)] text-sm leading-6 text-[#CFC8BE]">
                  Terms like{" "}
                  <TooltipTerm label="A reusable creative rulebook for the whole deck: palette, lighting, subject framing, symbolism, and what to avoid.">
                    Style Bible
                  </TooltipTerm>{" "}
                  and{" "}
                  <TooltipTerm label="A quality loop where Deck Designer spots weak generations, adjusts prompts or constraints, and queues a cleaner retry.">
                    automated repair loop
                  </TooltipTerm>{" "}
                  describe creative guardrails, not settings you need to configure manually.
                </p>
              </div>
            </div>

            {currentStep === 0 && (
              <div className="mt-6 grid gap-3 md:grid-cols-3">
                {examples.map((example) => (
                  <ConceptExampleCard
                    key={example.title}
                    example={example}
                    onUseExample={onUseExample}
                  />
                ))}
              </div>
            )}
          </div>

          <aside className="rounded-[24px] border border-[#2A2830] bg-[#121113]/58 p-5">
            <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.16em] text-[#D4A373]">
              What happens next
            </p>
            <ol className="mt-5 grid gap-4">
              {steps.map((item, index) => {
                const ActiveIcon = item.icon;
                const active = index === currentStep;
                const complete = index < currentStep;

                return (
                  <li key={item.title} className="flex gap-3">
                    <span
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-[4px] border transition-all duration-200",
                        active && "border-[#D4A373] bg-[#D4A373] text-[#121113]",
                        complete && "border-[#7C9A7E] bg-[#7C9A7E] text-[#121113]",
                        !active && !complete && "border-[#2A2830] bg-[#1B1A1F] text-[#8E8A97]",
                      )}
                    >
                      <ActiveIcon className="size-4" />
                    </span>
                    <span>
                      <span className="block font-[var(--font-body)] text-sm text-[#F3F0EA]">
                        {item.title}
                      </span>
                      <span className="mt-1 block font-[var(--font-body)] text-xs leading-5 text-[#8E8A97]">
                        {item.timeframe}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </aside>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 border-t border-[#2A2830] pt-5 sm:flex-row sm:items-center sm:justify-between">
          <Button
            variant="secondary"
            disabled={currentStep === 0}
            onClick={() => setCurrentStep((value) => Math.max(value - 1, 0))}
          >
            <ChevronLeftIcon data-icon="inline-start" />
            Back
          </Button>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="ghost" onClick={onSkip}>
              Skip and open wizard
            </Button>
            <Button variant="accent" onClick={goNext}>
              {currentStep === steps.length - 1 ? "Start the wizard" : "Continue"}
              {currentStep < steps.length - 1 && <ChevronRightIcon data-icon="inline-end" />}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
