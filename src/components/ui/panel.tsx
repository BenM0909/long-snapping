import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Panel({
  children,
  className,
  subdued = false,
}: {
  children: ReactNode;
  className?: string;
  subdued?: boolean;
}) {
  return (
    <section
      className={cn(
        "telemetry-line relative overflow-hidden rounded-xl p-5 md:p-6",
        subdued ? "panel-surface-soft" : "panel-surface",
        className,
      )}
    >
      {children}
    </section>
  );
}

