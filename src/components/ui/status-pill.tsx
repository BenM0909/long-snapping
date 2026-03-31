import { cn } from "@/lib/utils";

export function StatusPill({
  label,
  tone = "neutral",
}: {
  label: string;
  tone?: "success" | "warning" | "neutral";
}) {
  const toneStyles = {
    success: "bg-success/12 text-success",
    warning: "bg-secondary/12 text-secondary",
    neutral: "bg-white/8 text-muted-foreground",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.24em]",
        toneStyles[tone],
      )}
    >
      {label}
    </span>
  );
}

