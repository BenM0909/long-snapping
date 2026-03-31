import Link from "next/link";
import type { ReactNode } from "react";

import { buttonStyles } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  return (
    <div className="telemetry-line panel-surface relative overflow-hidden rounded-xl px-6 py-8 md:px-8">
      <div className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-start">
        <SectionHeading description={description} eyebrow={eyebrow} title={title} />
        <div className="flex flex-wrap items-center gap-3">
          {actions}
          <Link className={buttonStyles()} href="/workouts/new">
            Add Workout
          </Link>
        </div>
      </div>
    </div>
  );
}
