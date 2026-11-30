/** Find filings that were sent but never confirmed, so Ops can chase them. */
import { readFileSync } from "node:fs";

export type Row = Record<string, string>;

/**
 * Return rows that are submitted with no confirmation number and older than maxAgeHours.
 * Sort by due_date ascending so the most urgent filing is first.
 * `now` is a Date; `submitted_at` looks like "2026-11-15 09:00:00".
 */
export function findUnconfirmed(rows: Row[], now: Date, maxAgeHours = 24): Row[] {
  throw new Error("not implemented");
}

export function loadRows(path: string): Row[] {
  const [header, ...lines] = readFileSync(path, "utf8").trim().split("\n");
  const cols = header.split(",");
  return lines.map((line) => {
    const cells = line.split(",");
    return Object.fromEntries(cols.map((c, i) => [c, cells[i] ?? ""]));
  });
}
