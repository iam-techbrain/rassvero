import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-md border border-[rgba(17,19,23,0.14)] bg-white px-3.5 py-2 text-sm text-[#111317] placeholder:text-[#8E95A5] focus-visible:outline-none focus-visible:border-[#111317] focus-visible:ring-1 focus-visible:ring-[#111317] disabled:cursor-not-allowed disabled:opacity-50 transition-colors",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
