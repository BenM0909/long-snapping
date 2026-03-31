import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="rounded-xl bg-surface-low/80 px-5 py-8 text-center">
      <div className="mx-auto max-w-md space-y-3">
        <p className="font-display text-lg text-white">{title}</p>
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
        {actionHref && actionLabel ? (
          <Link className={buttonStyles()} href={actionHref}>
            {actionLabel}
          </Link>
        ) : null}
      </div>
    </div>
  );
}
