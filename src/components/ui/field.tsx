import * as React from "react";

import { cn } from "@/lib/utils";

type SharedProps = {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
};

export function InputField({
  label,
  hint,
  error,
  className,
  ...props
}: SharedProps & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="space-y-2">
      <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </span>
      <input
        className={cn(
          "w-full rounded-xl border border-white/8 bg-surface-low px-4 py-3 text-sm text-white outline-none placeholder:text-muted-foreground/60 focus:border-primary focus:shadow-[0_0_0_1px_rgba(133,173,255,0.22),0_0_32px_rgba(133,173,255,0.08)]",
          className,
        )}
        {...props}
      />
      {error ? (
        <span className="text-xs text-secondary">{error}</span>
      ) : hint ? (
        <span className="text-xs text-muted-foreground">{hint}</span>
      ) : null}
    </label>
  );
}

export function SelectField({
  label,
  hint,
  error,
  className,
  children,
  ...props
}: SharedProps & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <label className="space-y-2">
      <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </span>
      <select
        className={cn(
          "w-full appearance-none rounded-xl border border-white/8 bg-surface-low px-4 py-3 text-sm text-white outline-none focus:border-primary focus:shadow-[0_0_0_1px_rgba(133,173,255,0.22),0_0_32px_rgba(133,173,255,0.08)]",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      {error ? (
        <span className="text-xs text-secondary">{error}</span>
      ) : hint ? (
        <span className="text-xs text-muted-foreground">{hint}</span>
      ) : null}
    </label>
  );
}

export function TextareaField({
  label,
  hint,
  error,
  className,
  ...props
}: SharedProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <label className="space-y-2">
      <span className="block text-[11px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
        {label}
      </span>
      <textarea
        className={cn(
          "min-h-28 w-full rounded-xl border border-white/8 bg-surface-low px-4 py-3 text-sm text-white outline-none placeholder:text-muted-foreground/60 focus:border-primary focus:shadow-[0_0_0_1px_rgba(133,173,255,0.22),0_0_32px_rgba(133,173,255,0.08)]",
          className,
        )}
        {...props}
      />
      {error ? (
        <span className="text-xs text-secondary">{error}</span>
      ) : hint ? (
        <span className="text-xs text-muted-foreground">{hint}</span>
      ) : null}
    </label>
  );
}

