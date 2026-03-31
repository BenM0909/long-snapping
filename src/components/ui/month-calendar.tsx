import Link from "next/link";

import { Panel } from "@/components/ui/panel";
import { StatusPill } from "@/components/ui/status-pill";
import { cn } from "@/lib/utils";
import type { CalendarMonthData } from "@/lib/types";

const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function MonthCalendar({
  month,
  selectedDate,
  basePath = "/calendar",
}: {
  month: CalendarMonthData;
  selectedDate?: string;
  basePath?: string;
}) {
  return (
    <Panel className="space-y-5" subdued>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-primary/70">Consistency</p>
          <h3 className="mt-2 font-display text-xl text-white">{month.label}</h3>
        </div>
        <div className="flex gap-2">
          <StatusPill label="Complete" tone="success" />
          <StatusPill label="Missed" tone="warning" />
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        {dayNames.map((day) => (
          <div className="px-2 py-1" key={day}>
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {month.days.map((day) => {
          const stateClass =
            day.state === "complete"
              ? "bg-primary/16 text-white shadow-[0_0_24px_rgba(133,173,255,0.08)]"
              : day.state === "missed"
                ? "bg-secondary/10 text-secondary"
                : day.state === "future"
                  ? "bg-white/4 text-muted-foreground/50"
                  : "bg-white/4 text-muted-foreground";

          return (
            <Link
              className={cn(
                "relative flex min-h-20 flex-col rounded-xl px-3 py-3",
                stateClass,
                !day.isCurrentMonth && "opacity-35",
                day.isToday && "ring-1 ring-primary/50",
                selectedDate === day.date && "ring-1 ring-white/70",
              )}
              href={`${basePath}?month=${day.date.slice(0, 7)}&day=${day.date}`}
              key={day.date}
            >
              <span className="text-sm">{day.dayOfMonth}</span>
              <span className="mt-auto text-[10px] uppercase tracking-[0.18em]">
                {day.workouts.length > 0 ? `${day.workouts.length} log` : ""}
              </span>
              {day.isContinuationFromPrevious ? (
                <span className="absolute left-[-0.25rem] top-1/2 h-1 w-2 -translate-y-1/2 rounded-full bg-primary/50" />
              ) : null}
              {day.isContinuationToNext ? (
                <span className="absolute right-[-0.25rem] top-1/2 h-1 w-2 -translate-y-1/2 rounded-full bg-primary/50" />
              ) : null}
            </Link>
          );
        })}
      </div>
    </Panel>
  );
}
