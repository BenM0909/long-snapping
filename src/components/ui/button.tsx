import * as React from "react";

import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost" | "danger";
};

const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-primary text-black shadow-[0_0_30px_rgba(133,173,255,0.28)] hover:bg-[#9dbdff]",
  secondary:
    "bg-surface-high text-white hover:bg-surface-highest shadow-[0_12px_38px_rgba(0,0,0,0.2)]",
  ghost: "bg-transparent text-muted-foreground hover:bg-white/6 hover:text-white",
  danger: "bg-secondary text-black hover:bg-[#ff8754]",
};

export function buttonStyles(variant: NonNullable<ButtonProps["variant"]> = "primary") {
  return cn(
    "inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-medium tracking-[0.18em] uppercase transition-transform duration-200 ease-out hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40",
    variants[variant],
  );
}

export function Button({
  className,
  variant = "primary",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(buttonStyles(variant), className)}
      type={type}
      {...props}
    />
  );
}
