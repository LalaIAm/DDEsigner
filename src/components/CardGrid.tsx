"use client";

import { TarotCard, type TarotCardData } from "@/components/TarotCard";
import { cn } from "@/lib/utils";

export type CardGridProps = {
  cards: TarotCardData[];
  className?: string;
  selectedId?: string;
  onCardSelect?: (card: TarotCardData) => void;
  onCardPreview?: (card: TarotCardData) => void;
  onCardRegenerate?: (card: TarotCardData) => void;
};

export function CardGrid({
  cards,
  className,
  onCardPreview,
  onCardRegenerate,
  onCardSelect,
  selectedId,
}: CardGridProps) {
  if (cards.length === 0) {
    return (
      <div className="grid min-h-80 place-items-center rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] text-center text-[#8E8A97]">
        No cards match the current view.
      </div>
    );
  }

  return (
    <div className={cn("grid grid-cols-2 gap-4 md:grid-cols-3 2xl:grid-cols-4", className)}>
      {cards.map((card) => (
        <TarotCard
          key={card.id}
          card={card}
          selected={selectedId === card.id}
          onClick={() => onCardSelect?.(card)}
          onPreview={onCardPreview ? () => onCardPreview(card) : undefined}
          onRegenerate={onCardRegenerate ? () => onCardRegenerate(card) : undefined}
        />
      ))}
    </div>
  );
}
