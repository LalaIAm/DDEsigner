"use client";

import { PaletteIcon, SparklesIcon, SunMediumIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export type StyleGuideData = {
  title: string;
  palette: Array<{ name: string; value: string }>;
  lighting: string;
  visualRules: string[];
};

export function StyleGuide({
  guide,
  loading = false,
}: {
  guide: StyleGuideData;
  loading?: boolean;
}) {
  return (
    <Card loading={loading} className="rounded-[24px]">
      <CardHeader>
        <CardDescription>AI-generated Style Bible</CardDescription>
        <CardTitle className="text-3xl">{guide.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <section>
          <div className="flex items-center gap-2 text-[#D4A373]">
            <PaletteIcon className="size-4" />
            <h3 className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em]">Palette</h3>
          </div>
          <div className="mt-3 grid gap-2">
            {guide.palette.map((color) => (
              <div
                key={color.name}
                className="flex items-center justify-between rounded-[12px] border border-[#2A2830] bg-[#121113]/55 p-3"
              >
                <span className="font-[var(--font-body)] text-sm text-[#F3F0EA]">{color.name}</span>
                <span className="flex items-center gap-2 font-mono text-xs text-[#8E8A97]">
                  {color.value}
                  <span
                    className="size-5 rounded-full border border-[#F3F0EA]/20"
                    style={{ backgroundColor: color.value }}
                  />
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[16px] border border-[#2A2830] bg-[#121113]/55 p-4">
          <div className="flex items-center gap-2 text-[#D4A373]">
            <SunMediumIcon className="size-4" />
            <h3 className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em]">
              Lighting
            </h3>
          </div>
          <p className="mt-3 font-[var(--font-body)] text-sm leading-6 text-[#CFC8BE]">
            {guide.lighting}
          </p>
        </section>

        <section>
          <div className="flex items-center gap-2 text-[#D4A373]">
            <SparklesIcon className="size-4" />
            <h3 className="font-[var(--font-body)] text-xs uppercase tracking-[0.14em]">
              Visual Rules
            </h3>
          </div>
          <ul className="mt-3 grid gap-2">
            {guide.visualRules.map((rule) => (
              <li
                key={rule}
                className="rounded-[12px] border border-[#2A2830] bg-[#121113]/55 p-3 font-[var(--font-body)] text-sm leading-6 text-[#CFC8BE]"
              >
                {rule}
              </li>
            ))}
          </ul>
        </section>
      </CardContent>
    </Card>
  );
}
