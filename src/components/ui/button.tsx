import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { LoaderCircleIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-[4px] border bg-clip-padding px-6 py-3 text-sm font-medium whitespace-nowrap text-[#F3F0EA] shadow-sm transition-all duration-200 ease-out outline-none select-none focus-visible:border-[#D4A373] focus-visible:ring-3 focus-visible:ring-[#D4A373]/40 active:not-aria-[haspopup]:translate-y-px disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45 aria-busy:pointer-events-none aria-invalid:border-[#A64D5E] aria-invalid:ring-3 aria-invalid:ring-[#A64D5E]/25 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-[#4B3F72] bg-[#4B3F72] text-[#F3F0EA] hover:border-[#6D597A] hover:bg-[#574987] hover:shadow-[0_0_24px_rgba(75,63,114,0.45)] aria-expanded:border-[#6D597A] aria-expanded:bg-[#574987]",
        primary:
          "border-[#4B3F72] bg-[#4B3F72] text-[#F3F0EA] hover:border-[#6D597A] hover:bg-[#574987] hover:shadow-[0_0_24px_rgba(75,63,114,0.45)] aria-expanded:border-[#6D597A] aria-expanded:bg-[#574987]",
        outline:
          "border-[#6D597A] bg-transparent text-[#F3F0EA] hover:bg-[#6D597A]/20 hover:shadow-[0_0_20px_rgba(109,89,122,0.35)] aria-expanded:bg-[#6D597A]/20",
        secondary:
          "border-[#6D597A] bg-transparent text-[#F3F0EA] hover:bg-[#6D597A]/20 hover:shadow-[0_0_20px_rgba(109,89,122,0.35)] aria-expanded:bg-[#6D597A]/20",
        accent:
          "border-[#D4A373] bg-[#D4A373] text-[#121113] hover:bg-[#e0b789] hover:shadow-[0_0_24px_rgba(212,163,115,0.42)] aria-expanded:bg-[#e0b789]",
        ghost:
          "border-transparent bg-transparent text-[#F3F0EA] hover:bg-[#F3F0EA]/10 aria-expanded:bg-[#F3F0EA]/10",
        destructive:
          "border-[#A64D5E] bg-[#A64D5E]/20 text-[#F3F0EA] hover:bg-[#A64D5E]/35 hover:shadow-[0_0_22px_rgba(166,77,94,0.35)] focus-visible:border-[#A64D5E] focus-visible:ring-[#A64D5E]/25",
        link: "border-transparent bg-transparent px-0 py-0 text-[#D4A373] underline-offset-4 shadow-none hover:underline",
      },
      size: {
        default:
          "min-h-12 gap-2 px-6 py-3 has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5",
        xs: "min-h-8 gap-1 rounded-[4px] px-3 py-1.5 text-xs has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "min-h-10 gap-1.5 rounded-[4px] px-4 py-2 text-[0.8rem] has-data-[icon=inline-end]:pr-3.5 has-data-[icon=inline-start]:pl-3.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "min-h-14 gap-2.5 px-8 py-4 text-base has-data-[icon=inline-end]:pr-7 has-data-[icon=inline-start]:pl-7",
        icon: "size-12 p-0",
        "icon-xs": "size-8 rounded-[4px] p-0 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-10 rounded-[4px] p-0",
        "icon-lg": "size-14 rounded-[4px] p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  children,
  disabled,
  loading = false,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    loading?: boolean;
  }) {
  return (
    <ButtonPrimitive
      data-slot="button"
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size, className }))}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <LoaderCircleIcon data-icon="inline-start" className="animate-spin" />}
      {children}
    </ButtonPrimitive>
  );
}

export { Button, buttonVariants };
