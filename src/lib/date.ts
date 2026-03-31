import {
  addDays,
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameMonth,
  parse,
  startOfMonth,
  startOfWeek,
  subDays,
  subMonths,
} from "date-fns";

export function getTodayInTimeZone(timeZone: string) {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const parts = formatter.formatToParts(new Date());
  const year = parts.find((part) => part.type === "year")?.value ?? "1970";
  const month = parts.find((part) => part.type === "month")?.value ?? "01";
  const day = parts.find((part) => part.type === "day")?.value ?? "01";

  return `${year}-${month}-${day}`;
}

export function parseISODate(value: string) {
  return parse(value, "yyyy-MM-dd", new Date());
}

export function formatDisplayDate(value: string, pattern = "MMM d, yyyy") {
  return format(parseISODate(value), pattern);
}

export function formatDisplayTime(value: string) {
  return format(parse(value, "HH:mm:ss", new Date()), "h:mm a");
}

export function normalizeTime(value: string) {
  if (/^\d{2}:\d{2}$/.test(value)) {
    return `${value}:00`;
  }

  return value;
}

export function getMonthWindow(month?: string) {
  const current = month
    ? parse(`${month}-01`, "yyyy-MM-dd", new Date())
    : new Date();
  const start = startOfWeek(startOfMonth(current), { weekStartsOn: 0 });
  const end = endOfWeek(endOfMonth(current), { weekStartsOn: 0 });

  return {
    current,
    start,
    end,
    days: eachDayOfInterval({ start, end }),
    previousMonth: format(subMonths(current, 1), "yyyy-MM"),
    nextMonth: format(addMonths(current, 1), "yyyy-MM"),
    label: format(current, "MMMM yyyy"),
  };
}

export function getDateSequence(start: string, end: string) {
  return eachDayOfInterval({
    start: parseISODate(start),
    end: parseISODate(end),
  }).map((date) => format(date, "yyyy-MM-dd"));
}

export function shiftDate(date: string, amount: number) {
  return format(addDays(parseISODate(date), amount), "yyyy-MM-dd");
}

export function previousDate(date: string) {
  return format(subDays(parseISODate(date), 1), "yyyy-MM-dd");
}

export function sameMonth(date: string, monthDate: Date) {
  return isSameMonth(parseISODate(date), monthDate);
}

