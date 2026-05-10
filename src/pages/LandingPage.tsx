"use client";

import {
  BookOpenIcon,
  BrushIcon,
  ImageIcon,
  Layers3Icon,
  MoonStarIcon,
  SparklesIcon,
  WandSparklesIcon,
} from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Style Bible Generator",
    description:
      "Turn a raw deck idea into a reusable visual system with palette, symbolism, composition rules, and prompt constraints.",
    icon: BookOpenIcon,
  },
  {
    title: "AI Image Generation",
    description:
      "Generate illustrated card artwork from consistent prompts that reference the deck's approved creative direction.",
    icon: WandSparklesIcon,
  },
  {
    title: "Deck Workspace",
    description:
      "Review, refine, organize, and export cards from one dark creative workspace built for iterative deck production.",
    icon: Layers3Icon,
  },
];

const galleryCards = [
  {
    title: "The Moon Root",
    symbol: "Lunar bloom",
    gradient: "from-[#4B3F72] via-[#1B1A1F] to-[#121113]",
    icon: MoonStarIcon,
  },
  {
    title: "The Golden Seer",
    symbol: "Oracle flame",
    gradient: "from-[#D4A373] via-[#4B3F72] to-[#121113]",
    icon: SparklesIcon,
  },
  {
    title: "The Painted Gate",
    symbol: "Threshold",
    gradient: "from-[#6D597A] via-[#2A2830] to-[#121113]",
    icon: BrushIcon,
  },
  {
    title: "The Image Well",
    symbol: "Vision pool",
    gradient: "from-[#7C9A7E] via-[#1B1A1F] to-[#121113]",
    icon: ImageIcon,
  },
];

function LandingCard({
  gradient,
  icon: Icon,
  symbol,
  title,
}: {
  gradient: string;
  icon: typeof MoonStarIcon;
  symbol: string;
  title: string;
}) {
  return (
    <figure className="group relative aspect-[3/5] overflow-hidden rounded-[20px] border border-[#F3F0EA]/10 bg-[#1B1A1F] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-2 hover:border-[#D4A373]/50 hover:shadow-[0_30px_96px_rgba(0,0,0,0.62),0_0_42px_rgba(212,163,115,0.16)]">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_28%,rgba(243,240,234,0.18),transparent_34%),radial-gradient(circle_at_50%_72%,rgba(212,163,115,0.16),transparent_32%)]" />
      <div className="absolute inset-4 rounded-[16px] border border-[#F3F0EA]/18" />
      <div className="relative flex h-full flex-col items-center justify-between text-center">
        <figcaption className="font-[var(--font-body)] text-[11px] uppercase tracking-[0.18em] text-[#F3F0EA]/70">
          {symbol}
        </figcaption>

        <div className="flex size-24 items-center justify-center rounded-full border border-[#D4A373]/40 bg-[#121113]/45 shadow-[inset_0_1px_0_rgba(243,240,234,0.14)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-105">
          <Icon aria-hidden="true" className="size-12 text-[#D4A373]" />
        </div>

        <h3 className="max-w-[12rem] font-[var(--font-heading)] text-2xl leading-7 tracking-[-0.02em] text-[#F3F0EA]">
          {title}
        </h3>
      </div>
    </figure>
  );
}

export function LandingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#121113] text-[#F3F0EA] [scroll-behavior:smooth]">
      <style>{`
        @keyframes dd-rise-in {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .dd-reveal {
          animation: dd-rise-in 700ms ease both;
        }

        .dd-reveal-delay-1 {
          animation-delay: 120ms;
        }

        .dd-reveal-delay-2 {
          animation-delay: 220ms;
        }

        .dd-reveal-delay-3 {
          animation-delay: 320ms;
        }

        @media (prefers-reduced-motion: reduce) {
          .dd-reveal,
          .dd-reveal-delay-1,
          .dd-reveal-delay-2,
          .dd-reveal-delay-3 {
            animation: none;
          }
        }
      `}</style>

      <section className="relative isolate flex min-h-screen items-center px-6 py-24 md:px-10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_72%_20%,rgba(75,63,114,0.38),transparent_34%),radial-gradient(circle_at_18%_76%,rgba(212,163,115,0.16),transparent_30%)]" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent to-[#121113]" />

        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,1fr)_460px]">
          <div className="dd-reveal max-w-4xl">
            <h1 className="font-[var(--font-heading)] text-6xl leading-[0.95] tracking-[-0.02em] text-[#F3F0EA] md:text-7xl lg:text-8xl">
              Create Cinematic Tarot Decks with AI
            </h1>
            <p className="mt-8 max-w-2xl font-[var(--font-body)] text-lg leading-8 text-[#CFC8BE] md:text-xl md:leading-9">
              Transform an idea, mood, or symbolic system into a complete illustrated deck with a
              Style Bible, consistent card concepts, refined prompts, and export-ready artwork.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="/create"
                className={cn(
                  buttonVariants({ variant: "accent", size: "lg" }),
                  "shadow-[0_0_36px_rgba(212,163,115,0.28)]",
                )}
              >
                Start Creating
              </a>
              <a href="#gallery" className={buttonVariants({ variant: "secondary", size: "lg" })}>
                View Gallery
              </a>
            </div>
          </div>

          <div className="dd-reveal dd-reveal-delay-1 relative mx-auto hidden w-full max-w-[460px] lg:block">
            <div className="absolute -inset-6 rounded-[36px] bg-[#4B3F72]/20 blur-3xl" />
            <LandingCard
              gradient="from-[#D4A373] via-[#4B3F72] to-[#121113]"
              icon={MoonStarIcon}
              symbol="Generated preview"
              title="The Velvet Oracle"
            />
          </div>
        </div>
      </section>

      <section className="px-6 py-28 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="dd-reveal max-w-3xl">
            <h2 className="font-[var(--font-heading)] text-5xl leading-[1.02] tracking-[-0.02em] text-[#F3F0EA] md:text-6xl">
              A creative pipeline for complete decks, not one-off images.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {features.map(({ description, icon: Icon, title }, index) => (
              <article
                key={title}
                className="dd-reveal rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-7 shadow-[0_18px_64px_rgba(0,0,0,0.32)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A373]/40"
                style={{ animationDelay: `${index * 120}ms` }}
              >
                <div className="flex size-12 items-center justify-center rounded-[4px] border border-[#D4A373]/30 bg-[#D4A373]/10">
                  <Icon aria-hidden="true" className="size-6 text-[#D4A373]" />
                </div>
                <h3 className="mt-8 font-[var(--font-heading)] text-3xl leading-8 tracking-[-0.02em] text-[#F3F0EA]">
                  {title}
                </h3>
                <p className="mt-4 font-[var(--font-body)] text-sm leading-7 text-[#AFA8B8]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="px-6 py-28 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="dd-reveal flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <h2 className="font-[var(--font-heading)] text-5xl leading-[1.02] tracking-[-0.02em] text-[#F3F0EA] md:text-6xl">
                Preview a deck before the first export.
              </h2>
              <p className="mt-5 max-w-2xl font-[var(--font-body)] text-base leading-8 text-[#8E8A97]">
                Generated card directions stay anchored to the same Style Bible, giving each image a
                shared visual language while preserving individual symbolism.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {galleryCards.map((card, index) => (
              <div
                key={card.title}
                className="dd-reveal"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <LandingCard {...card} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default LandingPage;
