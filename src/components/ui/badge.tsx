import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.1em] transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#111317] text-white",
        secondary: "bg-[#F4F5F7] text-[#111317] border border-[rgba(17,19,23,0.12)]",
        outline: "border border-[rgba(17,19,23,0.16)] bg-white/95 text-[#111317]",
        ice: "bg-[#F0F4F8] text-[#2B303A]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
