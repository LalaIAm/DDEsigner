import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { LoaderCircleIcon } from "lucide-react";

import { cn } from "@/lib/utils";

function Input({
  className,
  disabled,
  loading = false,
  type,
  ...props
}: React.ComponentProps<"input"> & {
  loading?: boolean;
}) {
  return (
    <span className="relative block w-full">
      <InputPrimitive
        type={type}
        data-slot="input"
        aria-busy={loading || undefined}
        disabled={disabled || loading}
        className={cn(
          "h-12 w-full min-w-0 rounded-[4px] border border-[#2A2830] bg-[#1B1A1F] px-4 py-3 text-base text-[#F3F0EA] shadow-[inset_0_1px_0_rgba(243,240,234,0.04)] transition-all duration-200 outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[#F3F0EA] placeholder:text-[#8E8A97] hover:border-[#6D597A]/70 focus-visible:border-[#D4A373] focus-visible:ring-3 focus-visible:ring-[#D4A373]/25 disabled:pointer-events-none disabled:cursor-not-allowed disabled:border-[#2A2830]/70 disabled:bg-[#1B1A1F]/60 disabled:text-[#8E8A97] disabled:opacity-70 aria-invalid:border-[#A64D5E] aria-invalid:ring-3 aria-invalid:ring-[#A64D5E]/25 md:text-sm",
          loading && "pr-11",
          className,
        )}
        {...props}
      />
      {loading && (
        <LoaderCircleIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 animate-spin text-[#D4A373]"
        />
      )}
    </span>
  );
}

export { Input };
