"use client";

import { useMemo, useState } from "react";
import {
  BookOpenIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  PaletteIcon,
  SparklesIcon,
  WandSparklesIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Deck Concept",
    description: "Name the vision and emotional atmosphere for the deck.",
    icon: BookOpenIcon,
  },
  {
    title: "Art Direction",
    description: "Choose the visual language the Style Bible should honor.",
    icon: PaletteIcon,
  },
  {
    title: "Symbolism",
    description: "Add recurring themes, motifs, and details to preserve.",
    icon: SparklesIcon,
  },
  {
    title: "Confirm",
    description: "Review the creative brief before generation begins.",
    icon: CheckCircle2Icon,
  },
];

const moodOptions = [
  "Mystical",
  "Romantic",
  "Shadowy",
  "Celestial",
  "Botanical",
  "Regal",
  "Dreamlike",
  "Ancient",
];

const paletteOptions = [
  "Moonlit indigo and gold",
  "Velvet plum and candlelight",
  "Ivory parchment and ink",
  "Forest green and antique brass",
];

const initialForm = {
  title: "",
  concept: "",
  moods: [] as string[],
  artStyle: "",
  palette: "",
  styleNotes: "",
  symbolism: "",
  avoid: "",
};

type FormState = typeof initialForm;
type FormErrors = Partial<Record<keyof FormState, string>>;

function toggleValue(values: string[], value: string) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value];
}

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="font-[var(--font-body)] text-sm leading-5 text-[#A64D5E]">{message}</p>;
}

function WizardProgress({ currentStep }: { currentStep: number }) {
  return (
    <div className="grid gap-3 md:grid-cols-4">
      {steps.map(({ icon: Icon, title }, index) => {
        const isActive = index === currentStep;
        const isComplete = index < currentStep;

        return (
          <div key={title} className="flex items-center gap-3">
            <div
              className={cn(
                "flex size-10 shrink-0 items-center justify-center rounded-[4px] border transition-all duration-200",
                isActive && "border-[#D4A373] bg-[#D4A373] text-[#121113]",
                isComplete && "border-[#7C9A7E] bg-[#7C9A7E] text-[#121113]",
                !isActive && !isComplete && "border-[#2A2830] bg-[#1B1A1F] text-[#8E8A97]",
              )}
            >
              <Icon aria-hidden="true" className="size-5" />
            </div>
            <div className="hidden min-w-0 md:block">
              <p
                className={cn(
                  "truncate font-[var(--font-heading)] text-lg leading-5 tracking-[-0.02em]",
                  isActive || isComplete ? "text-[#F3F0EA]" : "text-[#8E8A97]",
                )}
              >
                {title}
              </p>
              <div className="mt-2 h-1 rounded-full bg-[#2A2830]">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-300",
                    isActive && "w-1/2 bg-[#D4A373]",
                    isComplete && "w-full bg-[#7C9A7E]",
                    !isActive && !isComplete && "w-0",
                  )}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MoodChip({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-4 py-2 font-[var(--font-body)] text-sm transition-all duration-200",
        active
          ? "border-[#D4A373] bg-[#D4A373]/18 text-[#F3F0EA] shadow-[0_0_24px_rgba(212,163,115,0.18)]"
          : "border-[#2A2830] bg-[#121113]/50 text-[#8E8A97] hover:border-[#6D597A] hover:text-[#F3F0EA]",
      )}
    >
      {children}
    </button>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-[#2A2830] bg-[#121113]/45 p-4">
      <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#8E8A97]">
        {label}
      </p>
      <p className="mt-2 font-[var(--font-body)] text-sm leading-6 text-[#F3F0EA]">
        {value || "Not specified"}
      </p>
    </div>
  );
}

export function CreateDeckPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});

  const progressLabel = useMemo(() => `${currentStep + 1} of ${steps.length}`, [currentStep]);

  const updateForm = <Key extends keyof FormState>(key: Key, value: FormState[Key]) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const validateStep = () => {
    const nextErrors: FormErrors = {};

    if (currentStep === 0) {
      if (!form.title.trim()) {
        nextErrors.title = "Give this deck a working title.";
      }
      if (form.concept.trim().length < 24) {
        nextErrors.concept = "Describe the deck idea in at least a sentence.";
      }
      if (form.moods.length === 0) {
        nextErrors.moods = "Choose at least one mood.";
      }
    }

    if (currentStep === 1) {
      if (!form.artStyle) {
        nextErrors.artStyle = "Choose an artistic style.";
      }
      if (!form.palette) {
        nextErrors.palette = "Choose a palette direction.";
      }
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const goNext = () => {
    if (!validateStep()) {
      return;
    }

    setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  };

  const goBack = () => {
    setErrors({});
    setCurrentStep((step) => Math.max(step - 1, 0));
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-5xl flex-col justify-center gap-8 py-4">
      <div className="text-center">
        <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.18em] text-[#D4A373]">
          AI Deck Creation Wizard
        </p>
        <h2 className="mt-3 font-[var(--font-heading)] text-5xl leading-[1.02] tracking-[-0.02em] text-[#F3F0EA]">
          Shape the first spark before the Style Bible begins.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl font-[var(--font-body)] text-base leading-7 text-[#8E8A97]">
          Answer a few creative prompts so Deck Designer can translate your intuition into a
          coherent illustrated tarot system.
        </p>
      </div>

      <WizardProgress currentStep={currentStep} />

      <Card className="overflow-visible rounded-[28px] border-[#2A2830] bg-[#1B1A1F] p-2 shadow-[0_24px_80px_rgba(0,0,0,0.46)]">
        <CardHeader className="px-6 pt-6 md:px-8 md:pt-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <CardDescription>
                Step {progressLabel}: {steps[currentStep]?.description}
              </CardDescription>
              <CardTitle className="mt-2 text-4xl md:text-5xl">
                {steps[currentStep]?.title}
              </CardTitle>
            </div>
            <div className="flex size-12 shrink-0 items-center justify-center rounded-[4px] border border-[#D4A373]/35 bg-[#D4A373]/10 text-[#D4A373]">
              {(() => {
                const Icon = steps[currentStep]?.icon ?? WandSparklesIcon;
                return <Icon aria-hidden="true" className="size-6" />;
              })()}
            </div>
          </div>
        </CardHeader>

        <CardContent className="px-6 pb-6 pt-2 md:px-8 md:pb-8">
          <div className="min-h-[420px] animate-in fade-in-0 slide-in-from-bottom-2 duration-300">
            {currentStep === 0 && (
              <div className="grid gap-6">
                <label className="grid gap-2">
                  <span className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
                    Deck title
                  </span>
                  <Input
                    value={form.title}
                    onChange={(event) => updateForm("title", event.target.value)}
                    placeholder="Celestial Botanica"
                    aria-invalid={Boolean(errors.title)}
                  />
                  <FieldError message={errors.title} />
                </label>

                <label className="grid gap-2">
                  <span className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
                    What is this deck about?
                  </span>
                  <Textarea
                    value={form.concept}
                    onChange={(event) => updateForm("concept", event.target.value)}
                    placeholder="A luminous tarot-inspired deck about intuition, botanical symbolism, and moonlit transformation..."
                    aria-invalid={Boolean(errors.concept)}
                    className="min-h-36 rounded-[16px] border-[#2A2830] bg-[#121113]/65 px-4 py-4 text-[#F3F0EA] placeholder:text-[#8E8A97] focus-visible:border-[#D4A373] focus-visible:ring-[#D4A373]/25"
                  />
                  <FieldError message={errors.concept} />
                </label>

                <div className="grid gap-3">
                  <span className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
                    Choose the mood
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {moodOptions.map((mood) => (
                      <MoodChip
                        key={mood}
                        active={form.moods.includes(mood)}
                        onClick={() => updateForm("moods", toggleValue(form.moods, mood))}
                      >
                        {mood}
                      </MoodChip>
                    ))}
                  </div>
                  <FieldError message={errors.moods} />
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div className="grid gap-6">
                <label className="grid gap-2">
                  <span className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
                    Artistic style
                  </span>
                  <select
                    value={form.artStyle}
                    onChange={(event) => updateForm("artStyle", event.target.value)}
                    aria-invalid={Boolean(errors.artStyle)}
                    className="h-12 rounded-[4px] border border-[#2A2830] bg-[#121113] px-4 font-[var(--font-body)] text-sm text-[#F3F0EA] outline-none transition-all duration-200 focus:border-[#D4A373] focus:ring-3 focus:ring-[#D4A373]/25"
                  >
                    <option value="">Select a visual treatment</option>
                    <option value="Photographic">Photographic</option>
                    <option value="Painted">Painted</option>
                    <option value="Illustrated">Illustrated</option>
                  </select>
                  <FieldError message={errors.artStyle} />
                </label>

                <div className="grid gap-3">
                  <span className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
                    Palette direction
                  </span>
                  <div className="grid gap-3 md:grid-cols-2">
                    {paletteOptions.map((palette) => (
                      <button
                        key={palette}
                        type="button"
                        onClick={() => updateForm("palette", palette)}
                        className={cn(
                          "rounded-[16px] border p-4 text-left font-[var(--font-body)] text-sm leading-6 transition-all duration-200",
                          form.palette === palette
                            ? "border-[#D4A373] bg-[#D4A373]/14 text-[#F3F0EA]"
                            : "border-[#2A2830] bg-[#121113]/55 text-[#8E8A97] hover:border-[#6D597A] hover:text-[#F3F0EA]",
                        )}
                      >
                        {palette}
                      </button>
                    ))}
                  </div>
                  <FieldError message={errors.palette} />
                </div>

                <label className="grid gap-2">
                  <span className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
                    Style notes
                  </span>
                  <Textarea
                    value={form.styleNotes}
                    onChange={(event) => updateForm("styleNotes", event.target.value)}
                    placeholder="Soft rim lighting, antique paper texture, elegant symbolic framing..."
                    className="min-h-28 rounded-[16px] border-[#2A2830] bg-[#121113]/65 px-4 py-4 text-[#F3F0EA] placeholder:text-[#8E8A97] focus-visible:border-[#D4A373] focus-visible:ring-[#D4A373]/25"
                  />
                </label>
              </div>
            )}

            {currentStep === 2 && (
              <div className="grid gap-6">
                <label className="grid gap-2">
                  <span className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
                    Recurring symbolism
                  </span>
                  <Textarea
                    value={form.symbolism}
                    onChange={(event) => updateForm("symbolism", event.target.value)}
                    placeholder="Crescent moons, root systems, candlelight, keys, mirrored water, golden thread..."
                    className="min-h-40 rounded-[16px] border-[#2A2830] bg-[#121113]/65 px-4 py-4 text-[#F3F0EA] placeholder:text-[#8E8A97] focus-visible:border-[#D4A373] focus-visible:ring-[#D4A373]/25"
                  />
                </label>

                <label className="grid gap-2">
                  <span className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
                    Avoid in this deck
                  </span>
                  <Textarea
                    value={form.avoid}
                    onChange={(event) => updateForm("avoid", event.target.value)}
                    placeholder="No neon colors, no busy typography, no photorealistic hands, no crowded backgrounds..."
                    className="min-h-32 rounded-[16px] border-[#2A2830] bg-[#121113]/65 px-4 py-4 text-[#F3F0EA] placeholder:text-[#8E8A97] focus-visible:border-[#D4A373] focus-visible:ring-[#D4A373]/25"
                  />
                </label>
              </div>
            )}

            {currentStep === 3 && (
              <div className="grid gap-4 md:grid-cols-2">
                <ReviewRow label="Deck title" value={form.title} />
                <ReviewRow label="Mood" value={form.moods.join(", ")} />
                <ReviewRow label="Artistic style" value={form.artStyle} />
                <ReviewRow label="Palette" value={form.palette} />
                <ReviewRow label="Concept" value={form.concept} />
                <ReviewRow label="Style notes" value={form.styleNotes} />
                <ReviewRow label="Symbolism" value={form.symbolism} />
                <ReviewRow label="Avoid" value={form.avoid} />
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-[#2A2830] pt-6 sm:flex-row sm:justify-between">
            <Button variant="secondary" disabled={currentStep === 0} onClick={goBack}>
              <ChevronLeftIcon data-icon="inline-start" />
              Back
            </Button>

            {currentStep < steps.length - 1 ? (
              <Button variant="accent" onClick={goNext}>
                Continue
                <ChevronRightIcon data-icon="inline-end" />
              </Button>
            ) : (
              <Button variant="accent">
                <WandSparklesIcon data-icon="inline-start" />
                Generate Style Bible
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default CreateDeckPage;
