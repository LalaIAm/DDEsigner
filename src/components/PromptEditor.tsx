"use client";

import { WandSparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export type PromptEditorProps = {
  label?: string;
  value: string;
  error?: string;
  loading?: boolean;
  onChange: (value: string) => void;
  onRegenerate?: () => void;
};

function highlightPrompt(value: string) {
  return value
    .split(/(Style Bible|negative prompt|cinematic|moonlit|gold|symbolic|tarot)/gi)
    .map((part, index) => {
      const highlighted = /Style Bible|negative prompt|cinematic|moonlit|gold|symbolic|tarot/i.test(
        part,
      );

      return (
        <span key={`${part}-${index}`} className={highlighted ? "text-[#D4A373]" : undefined}>
          {part}
        </span>
      );
    });
}

export function PromptEditor({
  error,
  label = "Image Prompt",
  loading = false,
  onChange,
  onRegenerate,
  value,
}: PromptEditorProps) {
  return (
    <section className="rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-5 shadow-[0_18px_64px_rgba(0,0,0,0.28)]">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#D4A373]">
            Prompt Editor
          </p>
          <h3 className="font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
            {label}
          </h3>
        </div>
        {onRegenerate && (
          <Button variant="accent" size="sm" loading={loading} onClick={onRegenerate}>
            <WandSparklesIcon data-icon="inline-start" />
            Regenerate
          </Button>
        )}
      </div>

      <div className="mt-4 rounded-[16px] border border-[#2A2830] bg-[#121113]/65 p-4">
        <p className="mb-3 font-mono text-xs leading-5 text-[#8E8A97]">{highlightPrompt(value)}</p>
        <Textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          className="min-h-40 rounded-[12px] border-[#2A2830] bg-[#0D0C0F]/70 px-4 py-4 font-mono text-sm leading-6 text-[#F3F0EA] placeholder:text-[#8E8A97] focus-visible:border-[#D4A373] focus-visible:ring-[#D4A373]/25"
        />
        {error && (
          <p className="mt-2 font-[var(--font-body)] text-sm leading-5 text-[#A64D5E]">{error}</p>
        )}
      </div>
    </section>
  );
}
