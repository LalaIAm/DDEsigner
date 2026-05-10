"use client";

import { useState } from "react";
import { DownloadIcon, FileArchiveIcon, FileJsonIcon, FileTextIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ExportFormat = "pdf" | "png_zip" | "json";

export type ExportOption = {
  format: ExportFormat;
  label: string;
  description: string;
};

const defaultOptions: ExportOption[] = [
  {
    format: "pdf",
    label: "Print PDF",
    description: "Deck proof with page layout and card fronts.",
  },
  {
    format: "png_zip",
    label: "PNG ZIP",
    description: "Individual card images for production workflows.",
  },
  {
    format: "json",
    label: "Metadata JSON",
    description: "Prompts, style data, card order, and generation records.",
  },
];

const formatIcons = {
  pdf: FileTextIcon,
  png_zip: FileArchiveIcon,
  json: FileJsonIcon,
};

export function ExportPanel({
  loading = false,
  onExport,
  options = defaultOptions,
}: {
  loading?: boolean;
  onExport?: (format: ExportFormat) => void;
  options?: ExportOption[];
}) {
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>(options[0]?.format ?? "pdf");

  return (
    <section className="rounded-[24px] border border-[#2A2830] bg-[#1B1A1F] p-5 shadow-[0_18px_64px_rgba(0,0,0,0.28)]">
      <p className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em] text-[#D4A373]">
        Export Deck
      </p>
      <h3 className="mt-1 font-[var(--font-heading)] text-2xl tracking-[-0.02em] text-[#F3F0EA]">
        Choose an output format
      </h3>

      <div className="mt-5 grid gap-3">
        {options.map((option) => {
          const Icon = formatIcons[option.format];
          const selected = selectedFormat === option.format;

          return (
            <button
              key={option.format}
              type="button"
              onClick={() => setSelectedFormat(option.format)}
              className={cn(
                "flex items-start gap-3 rounded-[16px] border p-4 text-left transition-all duration-200",
                selected
                  ? "border-[#D4A373] bg-[#D4A373]/14 shadow-[0_0_24px_rgba(212,163,115,0.16)]"
                  : "border-[#2A2830] bg-[#121113]/55 hover:border-[#6D597A]",
              )}
            >
              <Icon className={cn("mt-1 size-5", selected ? "text-[#D4A373]" : "text-[#8E8A97]")} />
              <span>
                <span className="block font-[var(--font-body)] text-sm text-[#F3F0EA]">
                  {option.label}
                </span>
                <span className="mt-1 block font-[var(--font-body)] text-xs leading-5 text-[#8E8A97]">
                  {option.description}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <Button
        className="mt-5 w-full"
        loading={loading}
        variant="accent"
        onClick={() => onExport?.(selectedFormat)}
      >
        <DownloadIcon data-icon="inline-start" />
        Export {selectedFormat.replace("_", " ").toUpperCase()}
      </Button>
    </section>
  );
}
