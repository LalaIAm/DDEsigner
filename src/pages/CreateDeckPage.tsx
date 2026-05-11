"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import {
  BookOpenIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  InfoIcon,
  LightbulbIcon,
  PaletteIcon,
  SparklesIcon,
  TrendingUpIcon,
  WandSparklesIcon,
} from "lucide-react";
import { OnboardingFlow, type OnboardingExample } from "@/components/OnboardingFlow";
import { StyleGuide, type StyleGuideData } from "@/components/StyleGuide";
import { StyleBibleLoading } from "@/components/StyleBibleLoading";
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

const artisticStyleSuggestions = [
  {
    label: "Painted",
    reason: "Often produces the strongest handmade, premium deck feel.",
  },
  {
    label: "Illustrated",
    reason: "Best when symbols and composition need to stay crisp across many cards.",
  },
  {
    label: "Photographic",
    reason: "Useful for cinematic realism, but needs tighter lighting and prop direction.",
  },
];

const lightingOptions = [
  "Moonlit rim lighting",
  "Soft candle glow",
  "Golden-hour warmth",
  "Dramatic chiaroscuro",
  "Diffuse studio light",
  "Low-key cinematic shadows",
];

const conceptExamples = [
  "A cinematic tarot deck for intuitive coaches, using moonlit botanicals, antique gold symbols, and gentle transformation themes.",
  "A shadow-work oracle deck for spiritual entrepreneurs, with regal velvet textures, candlelit mirrors, and threshold symbolism.",
  "A desert astrology deck for indie creators, blending sacred geometry, warm film grain, clay vessels, and sparse ceremonial scenes.",
];

const initialForm = {
  title: "",
  concept: "",
  moods: [] as string[],
  artStyle: "",
  palette: "",
  lighting: "",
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

function CharacterCount({ max, min, value }: { max: number; min: number; value: string }) {
  const length = value.trim().length;
  const optimal = length >= min && length <= max;

  return (
    <div className="flex items-center justify-between gap-3 font-[var(--font-body)] text-xs">
      <span className={optimal ? "text-[#7C9A7E]" : "text-[#8E8A97]"}>
        {length}/{max} characters
      </span>
      <span className={optimal ? "text-[#7C9A7E]" : "text-[#D4A373]"}>
        Best range: {min}-{max}
      </span>
    </div>
  );
}

function GuidanceCard({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: "info" | "success" | "warning";
}) {
  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-[16px] border p-4 font-[var(--font-body)] text-sm leading-6 transition-all duration-200",
        tone === "info" && "border-[#2A2830] bg-[#121113]/55 text-[#CFC8BE]",
        tone === "success" && "border-[#7C9A7E]/45 bg-[#7C9A7E]/12 text-[#CFE0D0]",
        tone === "warning" && "border-[#C28B47]/45 bg-[#C28B47]/12 text-[#E3C18F]",
      )}
    >
      {tone === "success" ? (
        <CheckCircle2Icon className="mt-1 size-4 shrink-0 text-[#7C9A7E]" />
      ) : tone === "warning" ? (
        <LightbulbIcon className="mt-1 size-4 shrink-0 text-[#D4A373]" />
      ) : (
        <InfoIcon className="mt-1 size-4 shrink-0 text-[#D4A373]" />
      )}
      <p>{children}</p>
    </div>
  );
}

function SuggestionChip({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-full border border-[#2A2830] bg-[#121113]/55 px-3 py-2 font-[var(--font-body)] text-xs text-[#CFC8BE] transition-all duration-200 hover:border-[#D4A373]/60 hover:bg-[#D4A373]/12 hover:text-[#F3F0EA]"
    >
      {children}
    </button>
  );
}

function ReadinessMeter({ score }: { score: number }) {
  const label = score >= 80 ? "Strong AI brief" : score >= 55 ? "Getting clearer" : "Early draft";

  return (
    <section className="rounded-[24px] border border-[#2A2830] bg-[#121113]/58 p-5">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#D4A373]">
            Generation readiness
          </p>
          <h3 className="mt-1 font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
            {label}
          </h3>
        </div>
        <div className="flex items-center gap-2 font-[var(--font-body)] text-sm text-[#D4A373]">
          <TrendingUpIcon className="size-4" />
          {score}%
        </div>
      </div>
      <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#1B1A1F]">
        <div
          className="h-full rounded-full bg-[#D4A373] shadow-[0_0_24px_rgba(212,163,115,0.32)] transition-all duration-300"
          style={{ width: `${score}%` }}
        />
      </div>
      <p className="mt-3 font-[var(--font-body)] text-xs leading-5 text-[#8E8A97]">
        Specific mood, lighting, palette, and symbolism give the AI stable anchors across a full
        78-card deck.
      </p>
    </section>
  );
}

function WizardProgress({ currentStep }: { currentStep: number }) {
  return (
    <div className="grid gap-3 md:grid-cols-4" aria-label="Wizard progress">
      {steps.map(({ icon: Icon, title }, index) => {
        const isActive = index === currentStep;
        const isComplete = index < currentStep;

        return (
          <div
            key={title}
            className="flex items-center gap-3"
            aria-current={isActive ? "step" : undefined}
          >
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

function scoreCreativeBrief(form: FormState) {
  let score = 0;

  if (form.title.trim()) score += 10;
  if (form.concept.trim().length >= 80) score += 22;
  else if (form.concept.trim().length >= 40) score += 12;
  if (form.moods.length >= 2) score += 14;
  else if (form.moods.length === 1) score += 8;
  if (form.artStyle) score += 12;
  if (form.palette) score += 12;
  if (form.lighting) score += 12;
  if (form.styleNotes.trim().length >= 40) score += 8;
  if (form.symbolism.trim().length >= 30) score += 6;
  if (form.avoid.trim().length >= 20) score += 4;

  return Math.min(score, 100);
}

function getConceptFeedback(concept: string) {
  const length = concept.trim().length;

  if (length === 0) {
    return "Start with the audience, emotional promise, and symbolic world. You can stay poetic.";
  }

  if (length < 80) {
    return "Add the intended audience, recurring symbols, and emotional arc. This helps the AI generate cards that feel related rather than random.";
  }

  if (length > 520) {
    return "This has rich detail. Consider trimming side stories so the Style Bible can extract the strongest visual rules.";
  }

  return "Strong concept detail. The AI has enough creative context to infer consistent card concepts.";
}

function getCombinationNudge(form: FormState) {
  if (form.artStyle === "Photographic" && !form.lighting) {
    return "Photographic decks benefit from a precise lighting choice so people, props, and backgrounds remain visually cohesive.";
  }

  if (form.moods.includes("Dreamlike") && form.moods.includes("Regal")) {
    return "Dreamlike plus regal is a strong pairing. Add one grounding texture, like velvet, stone, parchment, or botanicals.";
  }

  if (form.palette && form.lighting && form.moods.length >= 2) {
    return "This combination has strong production anchors: mood, palette, and lighting can carry consistency across the full deck.";
  }

  return "Higher-quality generations usually come from one clear mood family, one palette direction, and one repeatable lighting rule.";
}

function buildStyleGuidePreview(form: FormState): StyleGuideData {
  const palette = form.palette || "Moonlit indigo and gold";
  const paletteMap: Record<string, Array<{ name: string; value: string }>> = {
    "Moonlit indigo and gold": [
      { name: "Moonlit indigo", value: "#4B3F72" },
      { name: "Candle gold", value: "#D4A373" },
      { name: "Deep background", value: "#121113" },
    ],
    "Velvet plum and candlelight": [
      { name: "Velvet plum", value: "#6D597A" },
      { name: "Candlelight", value: "#D4A373" },
      { name: "Shadow surface", value: "#1B1A1F" },
    ],
    "Ivory parchment and ink": [
      { name: "Ivory parchment", value: "#F3F0EA" },
      { name: "Ink border", value: "#2A2830" },
      { name: "Muted taupe", value: "#8E8A97" },
    ],
    "Forest green and antique brass": [
      { name: "Forest green", value: "#7C9A7E" },
      { name: "Antique brass", value: "#C28B47" },
      { name: "Dark moss", value: "#1B1A1F" },
    ],
  };

  return {
    title: form.title.trim() || "Draft Style Bible",
    palette: paletteMap[palette] ?? paletteMap["Moonlit indigo and gold"]!,
    lighting:
      form.lighting ||
      "Choose a lighting direction to help every card share the same cinematic atmosphere.",
    visualRules: [
      form.moods.length > 0
        ? `Preserve a ${form.moods.join(", ").toLowerCase()} emotional tone.`
        : "Select two or three moods to shape the deck's emotional range.",
      form.artStyle
        ? `Render artwork as ${form.artStyle.toLowerCase()} imagery.`
        : "Choose an artistic treatment.",
      form.symbolism.trim()
        ? `Repeat symbols such as ${form.symbolism.trim().slice(0, 96)}.`
        : "Add recurring symbols that can appear across major and minor arcana.",
      form.avoid.trim()
        ? `Avoid ${form.avoid.trim().slice(0, 96)}.`
        : "Add a short negative direction to prevent unwanted visual drift.",
    ],
  };
}

export function CreateDeckPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isGeneratingStyleBible, setIsGeneratingStyleBible] = useState(false);
  const [liveMessage, setLiveMessage] = useState("Deck creation wizard loaded.");
  const [showOnboarding, setShowOnboarding] = useState(false);
  const stepTitleRef = useRef<HTMLDivElement | null>(null);

  const progressLabel = useMemo(() => `${currentStep + 1} of ${steps.length}`, [currentStep]);
  const readinessScore = useMemo(() => scoreCreativeBrief(form), [form]);
  const styleGuidePreview = useMemo(() => buildStyleGuidePreview(form), [form]);
  const conceptFeedback = useMemo(() => getConceptFeedback(form.concept), [form.concept]);
  const combinationNudge = useMemo(() => getCombinationNudge(form), [form]);

  useEffect(() => {
    setShowOnboarding(window.localStorage.getItem("deck-designer-onboarding-complete") !== "true");
  }, []);

  useEffect(() => {
    stepTitleRef.current?.focus();
    setLiveMessage(`Step ${currentStep + 1} of ${steps.length}: ${steps[currentStep]?.title}.`);
  }, [currentStep]);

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
    if (Object.keys(nextErrors).length > 0) {
      setLiveMessage(Object.values(nextErrors).join(" "));
    }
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

  const finishOnboarding = () => {
    window.localStorage.setItem("deck-designer-onboarding-complete", "true");
    setShowOnboarding(false);
  };

  const useOnboardingExample = (example: OnboardingExample) => {
    setForm(example);
    setErrors({});
    setCurrentStep(0);
  };

  const generateStyleBible = () => {
    setIsGeneratingStyleBible(true);
    setLiveMessage(
      "Style Bible generation started. Creating composition, lighting, and color rules.",
    );
    window.setTimeout(() => {
      setIsGeneratingStyleBible(false);
      setLiveMessage("Style Bible preview is ready.");
    }, 1800);
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-9rem)] w-full max-w-5xl flex-col justify-center gap-8 py-4">
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>
      {showOnboarding && (
        <OnboardingFlow
          onComplete={finishOnboarding}
          onSkip={finishOnboarding}
          onUseExample={useOnboardingExample}
        />
      )}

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
        {!showOnboarding && (
          <Button
            className="mt-5"
            variant="ghost"
            size="sm"
            onClick={() => setShowOnboarding(true)}
          >
            Replay first-run guide
          </Button>
        )}
      </div>

      <WizardProgress currentStep={currentStep} />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <Card className="overflow-visible rounded-[28px] border-[#2A2830] bg-[#1B1A1F] p-2 shadow-[0_24px_80px_rgba(0,0,0,0.46)]">
          <CardHeader className="px-6 pt-6 md:px-8 md:pt-8">
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div>
                <CardDescription>
                  Step {progressLabel}: {steps[currentStep]?.description}
                </CardDescription>
                <CardTitle
                  ref={stepTitleRef}
                  tabIndex={-1}
                  className="dd-focus-ring mt-2 text-4xl md:text-5xl"
                >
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
                    <CharacterCount value={form.concept} min={80} max={520} />
                    <FieldError message={errors.concept} />
                    <GuidanceCard
                      tone={
                        form.concept.trim().length >= 80
                          ? "success"
                          : form.concept.trim().length > 0
                            ? "warning"
                            : "info"
                      }
                    >
                      {conceptFeedback}
                    </GuidanceCard>
                    <div className="grid gap-2">
                      <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#8E8A97]">
                        Effective concept examples
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {conceptExamples.map((example) => (
                          <SuggestionChip
                            key={example}
                            onClick={() => updateForm("concept", example)}
                          >
                            Use example {conceptExamples.indexOf(example) + 1}
                          </SuggestionChip>
                        ))}
                      </div>
                    </div>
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
                    <GuidanceCard tone={form.moods.length >= 2 ? "success" : "warning"}>
                      {form.moods.length >= 2
                        ? "A focused mood set gives each card a shared emotional language while leaving room for variation."
                        : "Choose two or three moods. One mood can feel flat across 78 cards, while too many can dilute the visual direction."}
                    </GuidanceCard>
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
                    <div className="grid gap-2">
                      {artisticStyleSuggestions.map((suggestion) => (
                        <button
                          key={suggestion.label}
                          type="button"
                          onClick={() => updateForm("artStyle", suggestion.label)}
                          className={cn(
                            "rounded-[16px] border p-3 text-left transition-all duration-200",
                            form.artStyle === suggestion.label
                              ? "border-[#D4A373] bg-[#D4A373]/14"
                              : "border-[#2A2830] bg-[#121113]/50 hover:border-[#6D597A]",
                          )}
                        >
                          <span className="block font-[var(--font-body)] text-sm text-[#F3F0EA]">
                            {suggestion.label}
                          </span>
                          <span className="mt-1 block font-[var(--font-body)] text-xs leading-5 text-[#8E8A97]">
                            {suggestion.reason}
                          </span>
                        </button>
                      ))}
                    </div>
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
                    <GuidanceCard tone={form.palette ? "success" : "info"}>
                      Palette direction helps the Style Bible keep backgrounds, borders, accents,
                      and symbolic objects visually related across all card suits.
                    </GuidanceCard>
                  </div>

                  <div className="grid gap-3">
                    <span className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
                      Lighting preference
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {lightingOptions.map((lighting) => (
                        <SuggestionChip
                          key={lighting}
                          onClick={() => updateForm("lighting", lighting)}
                        >
                          {lighting}
                        </SuggestionChip>
                      ))}
                    </div>
                    {form.lighting && (
                      <Input
                        value={form.lighting}
                        onChange={(event) => updateForm("lighting", event.target.value)}
                        aria-label="Lighting preference"
                      />
                    )}
                    <GuidanceCard tone={form.lighting ? "success" : "warning"}>
                      More specific lighting direction helps maintain visual cohesion across 78
                      cards, especially when the image model must render many different scenes.
                    </GuidanceCard>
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
                    <CharacterCount value={form.styleNotes} min={40} max={260} />
                    <GuidanceCard tone={form.styleNotes.trim().length >= 40 ? "success" : "info"}>
                      Strong style notes describe repeatable production choices: texture, framing,
                      camera distance, ornament, and what should stay consistent card to card.
                    </GuidanceCard>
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
                    <CharacterCount value={form.symbolism} min={30} max={320} />
                    <GuidanceCard tone={form.symbolism.trim().length >= 30 ? "success" : "info"}>
                      Recurring symbols give the generator reusable motifs, so the deck can evolve
                      without losing its recognizable visual language.
                    </GuidanceCard>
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
                    <CharacterCount value={form.avoid} min={20} max={240} />
                    <GuidanceCard tone={form.avoid.trim().length >= 20 ? "success" : "info"}>
                      Gentle negative direction prevents visual drift. It should name what to avoid
                      without over-constraining the creative range.
                    </GuidanceCard>
                  </label>
                </div>
              )}

              {currentStep === 3 && (
                <div className="grid gap-4 md:grid-cols-2">
                  <ReviewRow label="Deck title" value={form.title} />
                  <ReviewRow label="Mood" value={form.moods.join(", ")} />
                  <ReviewRow label="Artistic style" value={form.artStyle} />
                  <ReviewRow label="Palette" value={form.palette} />
                  <ReviewRow label="Lighting" value={form.lighting} />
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
                <Button
                  variant="accent"
                  loading={isGeneratingStyleBible}
                  onClick={generateStyleBible}
                >
                  <WandSparklesIcon data-icon="inline-start" />
                  Generate Style Bible
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        <aside className="flex flex-col gap-4">
          <ReadinessMeter score={readinessScore} />
          {isGeneratingStyleBible ? (
            <StyleBibleLoading />
          ) : (
            <StyleGuide guide={styleGuidePreview} />
          )}
          <GuidanceCard tone={readinessScore >= 80 ? "success" : "warning"}>
            {combinationNudge}
          </GuidanceCard>
        </aside>
      </div>
    </div>
  );
}

export default CreateDeckPage;
