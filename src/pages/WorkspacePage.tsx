"use client";

import { useState } from "react";
import {
  DownloadIcon,
  EyeIcon,
  GripVerticalIcon,
  LoaderCircleIcon,
  RefreshCcwIcon,
  SaveIcon,
  Share2Icon,
  SparklesIcon,
  WandSparklesIcon,
  XIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ComponentErrorBoundary } from "@/components/ComponentErrorBoundary";
import { EmptyWorkspace } from "@/components/EmptyWorkspace";
import { ExportPanel } from "@/components/ExportPanel";
import { GenerationError } from "@/components/GenerationError";
import { GenerationProgress } from "@/components/GenerationProgress";
import { LoadingCard } from "@/components/LoadingCard";
import { PromptEditor } from "@/components/PromptEditor";
import { StyleGuide } from "@/components/StyleGuide";
import { cn } from "@/lib/utils";

type CardStatus = "generated" | "pending" | "failed";

type TarotCard = {
  id: string;
  number: number;
  title: string;
  suit: string;
  status: CardStatus;
  prompt: string;
  styleRule: string;
  quality: number | null;
};

const majorArcana = [
  "The Fool",
  "The Magician",
  "The High Priestess",
  "The Empress",
  "The Emperor",
  "The Hierophant",
  "The Lovers",
  "The Chariot",
  "Strength",
  "The Hermit",
  "Wheel of Fortune",
  "Justice",
  "The Hanged One",
  "Death",
  "Temperance",
  "The Devil",
  "The Tower",
  "The Star",
  "The Moon",
  "The Sun",
  "Judgement",
  "The World",
];

const suits = ["Wands", "Cups", "Swords", "Pentacles"];
const ranks = [
  "Ace",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
  "Page",
  "Knight",
  "Queen",
  "King",
];

function createCards(): TarotCard[] {
  const majorCards = majorArcana.map((title, index) => ({
    id: `major-${index}`,
    number: index + 1,
    title,
    suit: "Major Arcana",
    status: index % 9 === 0 ? "failed" : index % 7 === 0 ? "pending" : "generated",
    prompt: `Cinematic tarot card for ${title}, moonlit symbolism, velvet shadows, antique gold accents, consistent Style Bible framing.`,
    styleRule:
      "Deep indigo field, luminous focal symbol, restrained botanical ornament, no busy typography.",
    quality: index % 9 === 0 ? null : 78 + ((index * 7) % 18),
  })) satisfies TarotCard[];

  const minorCards = suits.flatMap((suit, suitIndex) =>
    ranks.map((rank, rankIndex) => {
      const number = majorCards.length + suitIndex * ranks.length + rankIndex + 1;
      return {
        id: `${suit.toLowerCase()}-${rank.toLowerCase()}`,
        number,
        title: `${rank} of ${suit}`,
        suit,
        status: number % 13 === 0 ? "failed" : number % 8 === 0 ? "pending" : "generated",
        prompt: `${rank} of ${suit} as a cinematic tarot illustration, coherent deck style, symbolic object-centered composition.`,
        styleRule: "Single central symbol, soft rim light, textured surface, gold linework.",
        quality: number % 13 === 0 ? null : 72 + ((number * 5) % 22),
      };
    }),
  ) satisfies TarotCard[];

  return [...majorCards, ...minorCards];
}

const statusStyles = {
  generated: "border-[#7C9A7E]/50 bg-[#7C9A7E]/14 text-[#BFD5C0]",
  pending: "border-[#C28B47]/50 bg-[#C28B47]/14 text-[#E3C18F]",
  failed: "border-[#A64D5E]/50 bg-[#A64D5E]/14 text-[#E2A8B4]",
};

const filterLabels: Array<"all" | CardStatus> = ["all", "generated", "pending", "failed"];

const styleGuideData = {
  title: "Celestial Botanica",
  palette: [
    { name: "Primary indigo", value: "#4B3F72" },
    { name: "Candle gold", value: "#D4A373" },
    { name: "Velvet surface", value: "#1B1A1F" },
  ],
  lighting: "Moonlit rim lighting, soft candle glow, and restrained gold reflections.",
  visualRules: [
    "Use a centered symbolic composition with clear negative space.",
    "Keep card backgrounds dark, tactile, and cinematic.",
    "Avoid busy typography, neon palettes, and crowded scenes.",
  ],
};

function DeckCard({
  card,
  dragging,
  selected,
  onDragStart,
  onDrop,
  onPreview,
  onRegenerate,
  onSelect,
  onToggleBatch,
}: {
  card: TarotCard;
  dragging: boolean;
  selected: boolean;
  onDragStart: () => void;
  onDrop: () => void;
  onPreview: () => void;
  onRegenerate: () => void;
  onSelect: () => void;
  onToggleBatch: () => void;
}) {
  return (
    <article
      draggable
      onDragStart={onDragStart}
      onDragOver={(event) => event.preventDefault()}
      onDrop={onDrop}
      className={cn(
        "group relative aspect-[3/5] overflow-hidden rounded-[18px] border bg-[#1B1A1F] p-3 shadow-[0_16px_48px_rgba(0,0,0,0.36)] transition-all duration-200",
        selected
          ? "border-[#D4A373] shadow-[0_24px_70px_rgba(0,0,0,0.48),0_0_30px_rgba(212,163,115,0.18)]"
          : "border-[#2A2830] hover:-translate-y-1 hover:border-[#6D597A]",
        dragging && "opacity-45",
      )}
      onClick={onSelect}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(212,163,115,0.2),transparent_32%),linear-gradient(145deg,rgba(75,63,114,0.5),rgba(18,17,19,0.8)_52%,rgba(27,26,31,1))]" />
      <div className="absolute inset-3 rounded-[14px] border border-[#F3F0EA]/12" />

      {card.status === "pending" && (
        <div className="absolute inset-0 grid place-items-center bg-[#121113]/55 backdrop-blur-[1px]">
          <LoaderCircleIcon className="size-7 animate-spin text-[#D4A373]" />
        </div>
      )}

      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onToggleBatch();
            }}
            className={cn(
              "size-5 rounded-[4px] border transition-colors",
              selected ? "border-[#D4A373] bg-[#D4A373]" : "border-[#F3F0EA]/24 bg-[#121113]/50",
            )}
            aria-label={`Select ${card.title} for batch actions`}
          />
          <GripVerticalIcon className="size-4 cursor-grab text-[#8E8A97]" />
        </div>

        <div className="mx-auto grid size-16 place-items-center rounded-full border border-[#D4A373]/35 bg-[#121113]/45 text-[#D4A373]">
          <SparklesIcon className="size-8" />
        </div>

        <div>
          <p className="font-[var(--font-body)] text-[10px] uppercase tracking-[0.16em] text-[#8E8A97]">
            {card.suit}
          </p>
          <h3 className="mt-1 font-[var(--font-heading)] text-xl leading-6 tracking-[-0.02em] text-[#F3F0EA]">
            {card.title}
          </h3>
          <div className="mt-3 flex items-center justify-between gap-2">
            <span
              className={cn("rounded-full border px-2 py-1 text-[10px]", statusStyles[card.status])}
            >
              {card.status}
            </span>
            {card.quality && (
              <span className="font-[var(--font-body)] text-[10px] text-[#D4A373]">
                {card.quality}%
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="absolute inset-x-3 bottom-3 flex translate-y-4 justify-end gap-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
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
      </div>
    </article>
  );
}

export function WorkspacePage({ deckId = "celestial-botanica" }: { deckId?: string }) {
  const [cards, setCards] = useState<TarotCard[]>(() => createCards());
  const [selectedCardId, setSelectedCardId] = useState("major-0");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [filter, setFilter] = useState<"all" | CardStatus>("all");
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [previewCard, setPreviewCard] = useState<TarotCard | null>(null);
  const [styleGuide, setStyleGuide] = useState(
    "Deep indigo atmosphere, antique gold accents, moonlit botanicals, centered symbolic composition, refined serif title treatment.",
  );

  const selectedCard = cards.find((card) => card.id === selectedCardId) ?? cards[0];
  const filteredCards = cards.filter((card) => filter === "all" || card.status === filter);
  const generatedCount = cards.filter((card) => card.status === "generated").length;
  const pendingCount = cards.filter((card) => card.status === "pending").length;
  const failedCount = cards.filter((card) => card.status === "failed").length;

  const deckProgress = Math.round((generatedCount / cards.length) * 100);
  const generationSteps = [
    {
      label: "Style Bible",
      description: "Palette, lighting, and deck-wide visual rules are locked.",
      status: "complete" as const,
    },
    {
      label: "Card Concepts",
      description: `${generatedCount} cards have a generated concept and image draft.`,
      status: generatedCount > 0 ? ("complete" as const) : ("running" as const),
    },
    {
      label: "Image Generation",
      description: `${pendingCount} cards are currently queued for rendering.`,
      status: pendingCount > 0 ? ("running" as const) : ("complete" as const),
    },
    {
      label: "Quality Evaluation",
      description:
        failedCount > 0 ? `${failedCount} cards need review.` : "No failed cards in review.",
      status: failedCount > 0 ? ("failed" as const) : ("complete" as const),
    },
  ];

  const updateSelectedCard = (patch: Partial<TarotCard>) => {
    setCards((current) =>
      current.map((card) => (card.id === selectedCard?.id ? { ...card, ...patch } : card)),
    );
  };

  const regenerateCard = (cardId: string) => {
    setCards((current) =>
      current.map((card) =>
        card.id === cardId ? { ...card, status: "pending", quality: null } : card,
      ),
    );

    window.setTimeout(() => {
      setCards((current) =>
        current.map((card) =>
          card.id === cardId ? { ...card, status: "generated", quality: 86 } : card,
        ),
      );
    }, 900);
  };

  const regenerateBatch = () => {
    selectedIds.forEach(regenerateCard);
  };

  const retryFailedCards = () => {
    cards.filter((card) => card.status === "failed").forEach((card) => regenerateCard(card.id));
  };

  const reorderCards = (targetId: string) => {
    if (!draggedId || draggedId === targetId) {
      return;
    }

    setCards((current) => {
      const draggedIndex = current.findIndex((card) => card.id === draggedId);
      const targetIndex = current.findIndex((card) => card.id === targetId);

      if (draggedIndex < 0 || targetIndex < 0) {
        return current;
      }

      const next = [...current];
      const [draggedCard] = next.splice(draggedIndex, 1);

      if (!draggedCard) {
        return current;
      }

      next.splice(targetIndex, 0, draggedCard);
      return next.map((card, index) => ({ ...card, number: index + 1 }));
    });
    setDraggedId(null);
  };

  const toggleBatchSelection = (cardId: string) => {
    setSelectedIds((current) =>
      current.includes(cardId) ? current.filter((id) => id !== cardId) : [...current, cardId],
    );
  };

  return (
    <div className="flex flex-col gap-5">
      <header className="flex flex-col gap-4 rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-5 shadow-[0_18px_64px_rgba(0,0,0,0.34)] xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.16em] text-[#D4A373]">
            Workspace / {deckId}
          </p>
          <h2 className="mt-2 font-[var(--font-heading)] text-4xl leading-10 tracking-[-0.02em] text-[#F3F0EA]">
            Celestial Botanica Deck
          </h2>
          <p className="mt-2 font-[var(--font-body)] text-sm leading-6 text-[#8E8A97]">
            78-card tarot deck with Style Bible consistency, prompt editing, and regeneration loops.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full border border-[#7C9A7E]/45 bg-[#7C9A7E]/12 px-3 py-2 font-[var(--font-body)] text-xs text-[#BFD5C0]">
            {deckProgress}% generated
          </span>
          <span className="rounded-full border border-[#C28B47]/45 bg-[#C28B47]/12 px-3 py-2 font-[var(--font-body)] text-xs text-[#E3C18F]">
            {pendingCount} pending
          </span>
          <Button variant="secondary" size="sm">
            <SaveIcon data-icon="inline-start" />
            Save
          </Button>
          <Button variant="secondary" size="sm">
            <Share2Icon data-icon="inline-start" />
            Share
          </Button>
          <Button variant="accent" size="sm">
            <DownloadIcon data-icon="inline-start" />
            Export
          </Button>
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)_340px]">
        <aside className="flex flex-col gap-4 rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-5 shadow-[0_18px_64px_rgba(0,0,0,0.28)]">
          <section>
            <h3 className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
              Deck Overview
            </h3>
            <div className="mt-4 grid gap-3">
              {[
                ["Generated", generatedCount],
                ["Pending", pendingCount],
                ["Failed", failedCount],
                ["Selected", selectedIds.length],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between rounded-[14px] border border-[#2A2830] bg-[#121113]/55 px-4 py-3"
                >
                  <span className="font-[var(--font-body)] text-sm text-[#8E8A97]">{label}</span>
                  <span className="font-[var(--font-body)] text-sm text-[#F3F0EA]">{value}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-[#2A2830] pt-5">
            <ComponentErrorBoundary fallbackTitle="Style guide unavailable">
              <StyleGuide guide={styleGuideData} />
            </ComponentErrorBoundary>
          </section>

          <section className="border-t border-[#2A2830] pt-5">
            <label className="grid gap-3">
              <span className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
                Style Overrides
              </span>
              <Textarea
                value={styleGuide}
                onChange={(event) => setStyleGuide(event.target.value)}
                className="min-h-32 rounded-[16px] border-[#2A2830] bg-[#121113]/65 px-4 py-4 text-[#F3F0EA] placeholder:text-[#8E8A97] focus-visible:border-[#D4A373] focus-visible:ring-[#D4A373]/25"
              />
            </label>
            <Button className="mt-3 w-full" variant="secondary" size="sm">
              <WandSparklesIcon data-icon="inline-start" />
              Apply Style Rules
            </Button>
          </section>

          <section className="border-t border-[#2A2830] pt-5">
            <ComponentErrorBoundary fallbackTitle="Progress unavailable">
              <GenerationProgress progress={deckProgress} steps={generationSteps} />
            </ComponentErrorBoundary>
          </section>
        </aside>

        <section className="min-w-0 rounded-[24px] border border-[#2A2830] bg-[#121113]/70 p-4 shadow-[inset_0_1px_0_rgba(243,240,234,0.04)]">
          <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {filterLabels.map((label) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => setFilter(label)}
                  className={cn(
                    "rounded-full border px-4 py-2 font-[var(--font-body)] text-xs capitalize transition-all duration-200",
                    filter === label
                      ? "border-[#D4A373] bg-[#D4A373]/16 text-[#F3F0EA]"
                      : "border-[#2A2830] bg-[#1B1A1F] text-[#8E8A97] hover:border-[#6D597A] hover:text-[#F3F0EA]",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="secondary"
                size="sm"
                disabled={selectedIds.length === 0}
                onClick={() => setSelectedIds([])}
              >
                Clear batch
              </Button>
              <Button
                variant="accent"
                size="sm"
                disabled={selectedIds.length === 0}
                onClick={regenerateBatch}
              >
                <RefreshCcwIcon data-icon="inline-start" />
                Regenerate selected
              </Button>
            </div>
          </div>

          {failedCount > 0 && (
            <ComponentErrorBoundary fallbackTitle="Generation error unavailable">
              <GenerationError
                className="mb-4"
                details={`${failedCount} card${failedCount === 1 ? "" : "s"} failed quality evaluation or image generation. Retry the failed batch, then refine prompts that keep failing.`}
                onRetry={retryFailedCards}
                retryLabel="Retry failed cards"
              />
            </ComponentErrorBoundary>
          )}

          {filteredCards.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 2xl:grid-cols-4">
              {filteredCards.map((card) =>
                card.status === "pending" ? (
                  <LoadingCard key={card.id} title={card.title} subtitle={card.suit} />
                ) : (
                  <DeckCard
                    key={card.id}
                    card={card}
                    dragging={draggedId === card.id}
                    selected={selectedCard?.id === card.id || selectedIds.includes(card.id)}
                    onDragStart={() => setDraggedId(card.id)}
                    onDrop={() => reorderCards(card.id)}
                    onPreview={() => setPreviewCard(card)}
                    onRegenerate={() => regenerateCard(card.id)}
                    onSelect={() => setSelectedCardId(card.id)}
                    onToggleBatch={() => toggleBatchSelection(card.id)}
                  />
                ),
              )}
            </div>
          ) : (
            <EmptyWorkspace
              actionLabel="Show all cards"
              description="No cards match the current status filter. Clear the filter to return to the full deck grid."
              onAction={() => setFilter("all")}
              title="This filtered view is empty."
            />
          )}
        </section>

        <aside className="rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-5 shadow-[0_18px_64px_rgba(0,0,0,0.28)]">
          {selectedCard ? (
            <div className="flex flex-col gap-5">
              <div>
                <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.16em] text-[#D4A373]">
                  Card editor
                </p>
                <h3 className="mt-2 font-[var(--font-heading)] text-3xl leading-8 tracking-[-0.02em] text-[#F3F0EA]">
                  {selectedCard.title}
                </h3>
                <p className="mt-1 font-[var(--font-body)] text-sm text-[#8E8A97]">
                  {selectedCard.suit} / Position {selectedCard.number}
                </p>
              </div>

              <div className="rounded-[16px] border border-[#2A2830] bg-[#121113]/55 p-4">
                <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#8E8A97]">
                  Status
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs capitalize",
                      statusStyles[selectedCard.status],
                    )}
                  >
                    {selectedCard.status}
                  </span>
                  <span className="font-[var(--font-body)] text-sm text-[#D4A373]">
                    {selectedCard.quality ? `${selectedCard.quality}% quality` : "Awaiting score"}
                  </span>
                </div>
              </div>

              <ComponentErrorBoundary fallbackTitle="Prompt editor unavailable">
                <PromptEditor
                  label={`${selectedCard.title} prompt`}
                  loading={selectedCard.status === "pending"}
                  value={selectedCard.prompt}
                  onChange={(prompt) => updateSelectedCard({ prompt })}
                  onRegenerate={() => regenerateCard(selectedCard.id)}
                />
              </ComponentErrorBoundary>

              <label className="grid gap-2">
                <span className="font-[var(--font-heading)] text-xl tracking-[-0.02em] text-[#F3F0EA]">
                  Style rules
                </span>
                <Textarea
                  value={selectedCard.styleRule}
                  onChange={(event) => updateSelectedCard({ styleRule: event.target.value })}
                  className="min-h-32 rounded-[16px] border-[#2A2830] bg-[#121113]/65 px-4 py-4 text-[#F3F0EA] placeholder:text-[#8E8A97] focus-visible:border-[#D4A373] focus-visible:ring-[#D4A373]/25"
                />
              </label>

              <div className="grid gap-2">
                <Button variant="accent" onClick={() => regenerateCard(selectedCard.id)}>
                  <RefreshCcwIcon data-icon="inline-start" />
                  Regenerate card
                </Button>
                <Button variant="secondary" onClick={() => setPreviewCard(selectedCard)}>
                  <EyeIcon data-icon="inline-start" />
                  Full preview
                </Button>
              </div>

              <ComponentErrorBoundary fallbackTitle="Export panel unavailable">
                <ExportPanel />
              </ComponentErrorBoundary>
            </div>
          ) : (
            <div className="grid min-h-80 place-items-center text-center text-[#8E8A97]">
              Select a card to edit its prompt and style rules.
            </div>
          )}
        </aside>
      </div>

      <div className="fixed right-6 bottom-6 z-30 flex flex-col gap-3">
        <Button
          size="icon-lg"
          variant="accent"
          onClick={() => selectedCard && regenerateCard(selectedCard.id)}
        >
          <RefreshCcwIcon />
          <span className="sr-only">Regenerate active card</span>
        </Button>
        <Button
          size="icon-lg"
          variant="secondary"
          onClick={() => selectedCard && setPreviewCard(selectedCard)}
        >
          <EyeIcon />
          <span className="sr-only">Preview active card</span>
        </Button>
      </div>

      {previewCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${previewCard.title} full-card preview`}
          className="fixed inset-0 z-50 grid place-items-center bg-[rgba(18,17,19,0.82)] p-6 backdrop-blur-md"
          onClick={() => setPreviewCard(null)}
        >
          <div
            className="relative grid w-full max-w-5xl gap-6 rounded-[28px] border border-[#2A2830] bg-[#1B1A1F] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.7)] md:grid-cols-[360px_minmax(0,1fr)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="absolute top-4 right-4 grid size-10 place-items-center rounded-[4px] text-[#8E8A97] transition-colors hover:bg-[#F3F0EA]/10 hover:text-[#F3F0EA]"
              onClick={() => setPreviewCard(null)}
              aria-label="Close preview"
            >
              <XIcon className="size-5" />
            </button>
            <DeckCard
              card={previewCard}
              dragging={false}
              selected={false}
              onDragStart={() => undefined}
              onDrop={() => undefined}
              onPreview={() => undefined}
              onRegenerate={() => regenerateCard(previewCard.id)}
              onSelect={() => undefined}
              onToggleBatch={() => undefined}
            />
            <div className="pr-10">
              <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.16em] text-[#D4A373]">
                Full-card preview
              </p>
              <h3 className="mt-3 font-[var(--font-heading)] text-5xl leading-[52px] tracking-[-0.02em] text-[#F3F0EA]">
                {previewCard.title}
              </h3>
              <p className="mt-4 font-[var(--font-body)] text-sm leading-7 text-[#8E8A97]">
                {previewCard.prompt}
              </p>
              <div className="mt-6 rounded-[16px] border border-[#2A2830] bg-[#121113]/55 p-4">
                <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#8E8A97]">
                  Style rule
                </p>
                <p className="mt-2 font-[var(--font-body)] text-sm leading-6 text-[#F3F0EA]">
                  {previewCard.styleRule}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WorkspacePage;
