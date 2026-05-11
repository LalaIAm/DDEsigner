"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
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
import { CardConceptEmpty } from "@/components/CardConceptEmpty";
import { ComponentErrorBoundary } from "@/components/ComponentErrorBoundary";
import { DeckGridSkeleton } from "@/components/DeckGridSkeleton";
import { EmptyWorkspace } from "@/components/EmptyWorkspace";
import { ExportPanel } from "@/components/ExportPanel";
import { GenerationError } from "@/components/GenerationError";
import { GenerationProgress } from "@/components/GenerationProgress";
import { LoadingCard } from "@/components/LoadingCard";
import { PromptEditor } from "@/components/PromptEditor";
import { StyleGuide } from "@/components/StyleGuide";
import { cn } from "@/lib/utils";

type CardStatus =
  | "queued"
  | "generating"
  | "evaluating"
  | "complete"
  | "regenerating"
  | "repairing"
  | "failed";

type TarotCard = {
  id: string;
  number: number;
  title: string;
  suit: string;
  status: CardStatus;
  progress: number;
  prompt: string;
  repairAttempt: number;
  revealKey: number;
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

function getInitialStatus(seed: number): CardStatus {
  if (seed % 17 === 0) {
    return "repairing";
  }

  if (seed % 13 === 0) {
    return "failed";
  }

  if (seed % 8 === 0) {
    return "evaluating";
  }

  if (seed % 7 === 0) {
    return "generating";
  }

  return "complete";
}

function getProgressForStatus(status: CardStatus) {
  const progressByStatus: Record<CardStatus, number> = {
    queued: 5,
    generating: 38,
    evaluating: 72,
    complete: 100,
    regenerating: 28,
    repairing: 54,
    failed: 100,
  };

  return progressByStatus[status];
}

function createCards(): TarotCard[] {
  const majorCards = majorArcana.map((title, index) => ({
    id: `major-${index}`,
    number: index + 1,
    title,
    suit: "Major Arcana",
    status: getInitialStatus(index + 1),
    progress: getProgressForStatus(getInitialStatus(index + 1)),
    prompt: `Cinematic tarot card for ${title}, moonlit symbolism, velvet shadows, antique gold accents, consistent Style Bible framing.`,
    repairAttempt: getInitialStatus(index + 1) === "repairing" ? 1 : 0,
    revealKey: 0,
    styleRule:
      "Deep indigo field, luminous focal symbol, restrained botanical ornament, no busy typography.",
    quality: getInitialStatus(index + 1) === "failed" ? null : 78 + ((index * 7) % 18),
  })) satisfies TarotCard[];

  const minorCards = suits.flatMap((suit, suitIndex) =>
    ranks.map((rank, rankIndex) => {
      const number = majorCards.length + suitIndex * ranks.length + rankIndex + 1;
      const status = getInitialStatus(number);
      return {
        id: `${suit.toLowerCase()}-${rank.toLowerCase()}`,
        number,
        title: `${rank} of ${suit}`,
        suit,
        status,
        progress: getProgressForStatus(status),
        prompt: `${rank} of ${suit} as a cinematic tarot illustration, coherent deck style, symbolic object-centered composition.`,
        repairAttempt: status === "repairing" ? 1 : 0,
        revealKey: 0,
        styleRule: "Single central symbol, soft rim light, textured surface, gold linework.",
        quality: status === "failed" ? null : 72 + ((number * 5) % 22),
      };
    }),
  ) satisfies TarotCard[];

  return [...majorCards, ...minorCards];
}

const statusStyles = {
  queued: "border-[#8E8A97]/50 bg-[#8E8A97]/12 text-[#CFC8BE]",
  generating: "border-[#D4A373]/50 bg-[#D4A373]/14 text-[#E3C18F]",
  evaluating: "border-[#6D597A]/55 bg-[#6D597A]/18 text-[#D8C7E0]",
  complete: "border-[#7C9A7E]/50 bg-[#7C9A7E]/14 text-[#BFD5C0]",
  regenerating: "border-[#D4A373]/60 bg-[#D4A373]/18 text-[#E8C99B]",
  repairing: "border-[#C28B47]/50 bg-[#C28B47]/14 text-[#E3C18F]",
  failed: "border-[#A64D5E]/50 bg-[#A64D5E]/14 text-[#E2A8B4]",
};

const filterLabels: Array<"all" | CardStatus> = [
  "all",
  "complete",
  "generating",
  "evaluating",
  "repairing",
  "failed",
];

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
  onKeyboardNavigate,
  setCardRef,
  tabIndex,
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
  onKeyboardNavigate: (direction: "next" | "previous" | "up" | "down") => void;
  setCardRef: (node: HTMLElement | null) => void;
  tabIndex: number;
}) {
  const descriptionId = `${card.id}-card-description`;
  const artworkDescription = `${card.title}, ${card.suit}. Symbolic generated artwork prompt: ${card.prompt}`;

  const handleKeyDown = (event: ReactKeyboardEvent<HTMLElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      onKeyboardNavigate("next");
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onKeyboardNavigate("previous");
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      onKeyboardNavigate("down");
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      onKeyboardNavigate("up");
    }
  };

  return (
    <article
      ref={setCardRef}
      aria-describedby={descriptionId}
      aria-label={`${card.title}. ${card.suit}. Status ${card.status}. ${card.quality ? `${card.quality}% quality.` : "Quality score pending."} Press Enter to select. Use arrow keys to move through cards.`}
      aria-selected={selected}
      draggable
      role="gridcell"
      tabIndex={tabIndex}
      onDragStart={onDragStart}
      onDragOver={(event) => event.preventDefault()}
      onDrop={onDrop}
      onKeyDown={handleKeyDown}
      className={cn(
        "dd-focus-ring group relative aspect-[3/5] overflow-hidden rounded-[18px] border bg-[#1B1A1F] p-3 shadow-[0_16px_48px_rgba(0,0,0,0.36)] transition-all duration-300 animate-in fade-in-0 zoom-in-95",
        selected
          ? "border-[#D4A373] shadow-[0_24px_70px_rgba(0,0,0,0.48),0_0_30px_rgba(212,163,115,0.18)]"
          : "border-[#2A2830] hover:-translate-y-1 hover:border-[#6D597A]",
        dragging && "opacity-45",
      )}
      onClick={onSelect}
    >
      <p id={descriptionId} className="sr-only">
        {artworkDescription}
      </p>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(212,163,115,0.2),transparent_32%),linear-gradient(145deg,rgba(75,63,114,0.5),rgba(18,17,19,0.8)_52%,rgba(27,26,31,1))]" />
      <div className="absolute inset-3 rounded-[14px] border border-[#F3F0EA]/12" />

      {card.repairAttempt > 0 && card.status === "complete" && (
        <div className="absolute top-3 right-3 z-10 rounded-full border border-[#7C9A7E]/45 bg-[#7C9A7E]/14 px-2 py-1 font-[var(--font-body)] text-[10px] text-[#BFD5C0]">
          repaired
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
          {card.status === "complete" ? (
            <SparklesIcon className="size-8 animate-in zoom-in-75 duration-500" />
          ) : (
            <LoaderCircleIcon className="size-8 animate-spin" />
          )}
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
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-[#121113]">
            <div
              className="h-full rounded-full bg-[#7C9A7E] transition-all duration-500"
              style={{ width: `${card.progress}%` }}
            />
          </div>
        </div>
      </div>

      {card.status === "complete" && (
        <div
          key={card.revealKey}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(243,240,234,0.2),transparent_34%)] dd-card-reveal"
        />
      )}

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
  const [liveMessage, setLiveMessage] = useState("Workspace loaded.");
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});
  const styleEditorRef = useRef<HTMLTextAreaElement | null>(null);
  const gridRegionRef = useRef<HTMLElement | null>(null);
  const closePreviewRef = useRef<HTMLButtonElement | null>(null);
  const timersRef = useRef<number[]>([]);

  const selectedCard = cards.find((card) => card.id === selectedCardId) ?? cards[0];
  const filteredCards = cards.filter((card) => filter === "all" || card.status === filter);
  const focusedGridCardId = filteredCards.some((card) => card.id === selectedCard?.id)
    ? selectedCard?.id
    : filteredCards[0]?.id;
  const completeCount = cards.filter((card) => card.status === "complete").length;
  const generatingCount = cards.filter((card) =>
    ["queued", "generating", "regenerating"].includes(card.status),
  ).length;
  const evaluatingCount = cards.filter((card) => card.status === "evaluating").length;
  const repairingCount = cards.filter((card) => card.status === "repairing").length;
  const failedCount = cards.filter((card) => card.status === "failed").length;
  const repairedCount = cards.filter(
    (card) => card.repairAttempt > 0 && card.status === "complete",
  ).length;
  const activeQueueCount = generatingCount + evaluatingCount + repairingCount;

  const deckProgress = Math.round((completeCount / cards.length) * 100);
  const estimatedSecondsRemaining = cards.reduce((total, card) => {
    if (card.status === "queued") return total + 45;
    if (card.status === "generating") return total + 32;
    if (card.status === "regenerating") return total + 38;
    if (card.status === "evaluating") return total + 14;
    if (card.status === "repairing") return total + 50;
    return total;
  }, 0);
  const estimatedTimeRemaining =
    estimatedSecondsRemaining > 0
      ? `${Math.max(1, Math.ceil(estimatedSecondsRemaining / 60))} min`
      : "Ready";
  const generationSteps = [
    {
      label: "Style Bible",
      description: "Palette, lighting, and deck-wide visual rules are locked.",
      status: "complete" as const,
    },
    {
      label: "Card Concepts",
      description: `${completeCount} cards have a generated concept and image draft.`,
      status: completeCount > 0 ? ("complete" as const) : ("running" as const),
    },
    {
      label: "Image Generation",
      description: `${generatingCount} cards are rendering or waiting to render.`,
      status: generatingCount > 0 ? ("running" as const) : ("complete" as const),
    },
    {
      label: "Quality Evaluation",
      description: `${evaluatingCount} cards are being checked for composition and style fit.`,
      status: evaluatingCount > 0 ? ("running" as const) : ("complete" as const),
    },
    {
      label: "Repair Loop",
      description:
        repairingCount > 0
          ? `${repairingCount} weak cards are being improved automatically.`
          : failedCount > 0
            ? `${failedCount} cards can be retried.`
            : "No weak cards need repair.",
      status:
        repairingCount > 0
          ? ("running" as const)
          : failedCount > 0
            ? ("failed" as const)
            : ("complete" as const),
    },
  ];

  useEffect(() => {
    const timers = timersRef.current;

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    setLiveMessage(
      `${deckProgress}% complete. ${activeQueueCount} cards active. ${failedCount} cards need attention. Estimated time remaining ${estimatedTimeRemaining}.`,
    );
  }, [activeQueueCount, deckProgress, estimatedTimeRemaining, failedCount]);

  useEffect(() => {
    if (previewCard) {
      closePreviewRef.current?.focus();
    }
  }, [previewCard]);

  useEffect(() => {
    const isEditableTarget = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) {
        return false;
      }

      return Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
    };

    const handleShortcut = (event: KeyboardEvent) => {
      if (!event.altKey || isEditableTarget(event.target)) {
        return;
      }

      const key = event.key.toLowerCase();

      if (key === "r" && selectedCard) {
        event.preventDefault();
        regenerateCard(selectedCard.id);
        setLiveMessage(`Regenerating ${selectedCard.title}.`);
      }

      if (key === "b") {
        event.preventDefault();
        styleEditorRef.current?.focus();
        setLiveMessage("Style Bible editor focused.");
      }

      if (key === "g") {
        event.preventDefault();
        cardRefs.current[selectedCardId]?.focus();
        setLiveMessage("Deck grid focused. Use arrow keys to move between cards.");
      }

      if (key === "l") {
        event.preventDefault();
        startQueuedGeneration();
        setLiveMessage("Generation loop started for the next queued cards.");
      }
    };

    window.addEventListener("keydown", handleShortcut);

    return () => window.removeEventListener("keydown", handleShortcut);
  });

  const updateSelectedCard = (patch: Partial<TarotCard>) => {
    setCards((current) =>
      current.map((card) => (card.id === selectedCard?.id ? { ...card, ...patch } : card)),
    );
  };

  const scheduleTimer = (callback: () => void, delay: number) => {
    const timer = window.setTimeout(callback, delay);
    timersRef.current.push(timer);
  };

  const runGenerationLoop = (
    cardId: string,
    startStatus: "generating" | "regenerating" | "repairing",
  ) => {
    setCards((current) =>
      current.map((card) =>
        card.id === cardId
          ? {
              ...card,
              status: startStatus,
              progress: startStatus === "repairing" ? 46 : 20,
              quality: null,
              repairAttempt:
                startStatus === "repairing" || startStatus === "regenerating"
                  ? card.repairAttempt + 1
                  : card.repairAttempt,
            }
          : card,
      ),
    );
    setLiveMessage(`${startStatus} ${cards.find((card) => card.id === cardId)?.title ?? "card"}.`);

    scheduleTimer(() => {
      setCards((current) =>
        current.map((card) =>
          card.id === cardId ? { ...card, status: "evaluating", progress: 72 } : card,
        ),
      );
      setLiveMessage(
        `${cards.find((card) => card.id === cardId)?.title ?? "Card"} is in quality evaluation.`,
      );
    }, 850);

    scheduleTimer(() => {
      setCards((current) => {
        const target = current.find((card) => card.id === cardId);

        if (!target) {
          return current;
        }

        const shouldAutoRepair =
          startStatus === "generating" && target.number % 11 === 0 && target.repairAttempt === 0;

        if (!shouldAutoRepair) {
          setLiveMessage(`${target.title} completed quality evaluation.`);
          return current.map((card) =>
            card.id === cardId
              ? {
                  ...card,
                  status: "complete",
                  progress: 100,
                  quality: startStatus === "repairing" || startStatus === "regenerating" ? 90 : 84,
                  revealKey: card.revealKey + 1,
                }
              : card,
          );
        }

        setLiveMessage(
          `${target.title} entered the automated repair loop for quality improvement.`,
        );
        return current.map((card) =>
          card.id === cardId
            ? {
                ...card,
                status: "repairing",
                progress: 54,
                repairAttempt: card.repairAttempt + 1,
                quality: 64,
              }
            : card,
        );
      });
    }, 1700);

    scheduleTimer(() => {
      setCards((current) => {
        const target = current.find((card) => card.id === cardId);

        if (target?.status !== "repairing") {
          return current;
        }

        return current.map((card) =>
          card.id === cardId ? { ...card, status: "evaluating", progress: 82 } : card,
        );
      });
      setLiveMessage("Repair pass completed. Card returned to quality evaluation.");
    }, 2500);

    scheduleTimer(() => {
      setCards((current) => {
        const target = current.find((card) => card.id === cardId);

        if (target?.status !== "evaluating" || target.progress < 80) {
          return current;
        }

        return current.map((card) =>
          card.id === cardId
            ? {
                ...card,
                status: "complete",
                progress: 100,
                quality: 91,
                revealKey: card.revealKey + 1,
              }
            : card,
        );
      });
      setLiveMessage("Final artwork accepted after quality evaluation.");
    }, 3300);
  };

  const startQueuedGeneration = () => {
    cards
      .filter((card) => card.status !== "complete")
      .slice(0, 8)
      .forEach((card, index) => {
        setCards((current) =>
          current.map((currentCard) =>
            currentCard.id === card.id
              ? { ...currentCard, status: "queued", progress: 5, quality: null }
              : currentCard,
          ),
        );

        scheduleTimer(() => runGenerationLoop(card.id, "generating"), index * 240);
      });
    setLiveMessage("Generation loop started. Placeholder cards are queued immediately.");
  };

  const regenerateCard = (cardId: string) => {
    setCards((current) =>
      current.map((card) =>
        card.id === cardId
          ? {
              ...card,
              status: "regenerating",
              progress: 18,
              quality: null,
              repairAttempt: card.repairAttempt + 1,
            }
          : card,
      ),
    );
    runGenerationLoop(cardId, "regenerating");
  };

  const regenerateBatch = () => {
    selectedIds.forEach(regenerateCard);
  };

  const retryFailedCards = () => {
    cards
      .filter((card) => card.status === "failed")
      .forEach((card, index) =>
        scheduleTimer(() => runGenerationLoop(card.id, "repairing"), index * 220),
      );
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

  const focusCardByIndex = (
    currentCardId: string,
    direction: "next" | "previous" | "up" | "down",
  ) => {
    const currentIndex = filteredCards.findIndex((card) => card.id === currentCardId);
    const gridColumns = 4;
    const offset =
      direction === "next"
        ? 1
        : direction === "previous"
          ? -1
          : direction === "down"
            ? gridColumns
            : -gridColumns;
    const nextIndex = Math.max(0, Math.min(filteredCards.length - 1, currentIndex + offset));
    const nextCard = filteredCards[nextIndex];

    if (!nextCard) {
      return;
    }

    setSelectedCardId(nextCard.id);
    window.requestAnimationFrame(() => cardRefs.current[nextCard.id]?.focus());
  };

  return (
    <div className="flex flex-col gap-5">
      <a className="dd-skip-link" href="#deck-grid">
        Skip to deck grid
      </a>
      <a className="dd-skip-link left-44" href="#card-editor">
        Skip to card editor
      </a>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveMessage}
      </div>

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
            {deckProgress}% complete
          </span>
          <span className="rounded-full border border-[#C28B47]/45 bg-[#C28B47]/12 px-3 py-2 font-[var(--font-body)] text-xs text-[#E3C18F]">
            {estimatedTimeRemaining} remaining
          </span>
          <Button variant="primary" size="sm" onClick={startQueuedGeneration}>
            <WandSparklesIcon data-icon="inline-start" />
            Start loop
          </Button>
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
        <p className="font-[var(--font-body)] text-xs leading-5 text-[#8E8A97] xl:basis-full">
          Keyboard shortcuts: Alt+G focuses the deck grid, Alt+R regenerates the selected card,
          Alt+B opens style rules, Alt+L starts the generation loop.
        </p>
      </header>

      <div className="grid gap-5 xl:grid-cols-[280px_minmax(0,1fr)_340px]">
        <aside
          aria-label="Deck overview and Style Bible"
          className="flex flex-col gap-4 rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-5 shadow-[0_18px_64px_rgba(0,0,0,0.28)]"
        >
          <section>
            <h3 className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
              Deck Overview
            </h3>
            <div className="mt-4 grid gap-3">
              {[
                ["Complete", completeCount],
                ["Generating", generatingCount],
                ["Evaluating", evaluatingCount],
                ["Repairing", repairingCount],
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
                ref={styleEditorRef}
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
              <GenerationProgress
                activeCount={activeQueueCount}
                estimatedTimeRemaining={estimatedTimeRemaining}
                progress={deckProgress}
                repairedCount={repairedCount}
                steps={generationSteps}
              />
            </ComponentErrorBoundary>
          </section>
        </aside>

        <section
          id="deck-grid"
          ref={gridRegionRef}
          aria-label="Deck card grid"
          className="min-w-0 rounded-[24px] border border-[#2A2830] bg-[#121113]/70 p-4 shadow-[inset_0_1px_0_rgba(243,240,234,0.04)]"
        >
          <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {filterLabels.map((label) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={filter === label}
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
                details={`${failedCount} card${failedCount === 1 ? "" : "s"} need a quality-improvement pass. The repair loop will regenerate weak details, then re-evaluate style consistency before accepting final artwork.`}
                onRetry={retryFailedCards}
                retryLabel="Run repair loop"
                title="Quality repair available"
              />
            </ComponentErrorBoundary>
          )}

          {cards.length === 0 ? (
            <CardConceptEmpty onStart={startQueuedGeneration} />
          ) : completeCount === 0 && activeQueueCount > 0 ? (
            <DeckGridSkeleton />
          ) : filteredCards.length > 0 ? (
            <div
              role="grid"
              aria-label="Tarot deck cards. Use arrow keys to move, Enter to select, and toolbar buttons for preview or regeneration."
              className="grid grid-cols-2 gap-4 md:grid-cols-3 2xl:grid-cols-4"
            >
              {filteredCards.map((card) =>
                card.status !== "complete" && card.status !== "failed" ? (
                  <LoadingCard
                    key={card.id}
                    progress={card.progress}
                    repairAttempt={card.repairAttempt}
                    stage={card.status}
                    title={card.title}
                    subtitle={card.suit}
                    onClick={() => setSelectedCardId(card.id)}
                    onPreview={() => setPreviewCard(card)}
                  />
                ) : (
                  <DeckCard
                    key={card.id}
                    card={card}
                    dragging={draggedId === card.id}
                    selected={selectedCard?.id === card.id || selectedIds.includes(card.id)}
                    onDragStart={() => setDraggedId(card.id)}
                    onDrop={() => reorderCards(card.id)}
                    onKeyboardNavigate={(direction) => focusCardByIndex(card.id, direction)}
                    onPreview={() => setPreviewCard(card)}
                    onRegenerate={() => regenerateCard(card.id)}
                    onSelect={() => setSelectedCardId(card.id)}
                    onToggleBatch={() => toggleBatchSelection(card.id)}
                    setCardRef={(node) => {
                      cardRefs.current[card.id] = node;
                    }}
                    tabIndex={focusedGridCardId === card.id ? 0 : -1}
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

        <aside
          id="card-editor"
          aria-label="Selected card editor"
          className="rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-5 shadow-[0_18px_64px_rgba(0,0,0,0.28)]"
        >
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
                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-[#1B1A1F]">
                  <div
                    className="h-full rounded-full bg-[#D4A373] transition-all duration-500"
                    style={{ width: `${selectedCard.progress}%` }}
                  />
                </div>
                {selectedCard.repairAttempt > 0 && (
                  <p className="mt-3 font-[var(--font-body)] text-xs leading-5 text-[#BFD5C0]">
                    Repair pass {selectedCard.repairAttempt} is framed as quality improvement: weak
                    details are regenerated before final artwork is accepted.
                  </p>
                )}
              </div>

              <ComponentErrorBoundary fallbackTitle="Prompt editor unavailable">
                <PromptEditor
                  label={`${selectedCard.title} prompt`}
                  loading={selectedCard.status !== "complete" && selectedCard.status !== "failed"}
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
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setPreviewCard(null);
            }
          }}
        >
          <div
            className="relative grid w-full max-w-5xl gap-6 rounded-[28px] border border-[#2A2830] bg-[#1B1A1F] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.7)] md:grid-cols-[360px_minmax(0,1fr)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closePreviewRef}
              type="button"
              className="dd-focus-ring absolute top-4 right-4 grid size-10 place-items-center rounded-[4px] text-[#8E8A97] transition-colors hover:bg-[#F3F0EA]/10 hover:text-[#F3F0EA]"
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
              onKeyboardNavigate={() => undefined}
              onPreview={() => undefined}
              onRegenerate={() => regenerateCard(previewCard.id)}
              onSelect={() => undefined}
              onToggleBatch={() => undefined}
              setCardRef={() => undefined}
              tabIndex={-1}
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
