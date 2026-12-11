/** Tiny classnames joiner — avoids pulling in clsx/tailwind-merge for a few kb. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

/** Format an ISO-ish date string ("2025", "2025-06", "2026-07-29") for display. */
export function formatDate(value: string): string {
  const parts = value.split("-");
  const [year, month, day] = parts;
  if (!month) return year ?? value;
  const date = new Date(Number(year), Number(month) - 1, day ? Number(day) : 1);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    ...(day ? { day: "numeric" } : {}),
  });
}
