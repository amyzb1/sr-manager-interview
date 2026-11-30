import { describe, expect, it } from "vitest";
import { findUnconfirmed, type Row } from "../src/reconcile";

const NOW = new Date("2026-11-18T12:00:00");

function row(filing_id: string, submitted_at: string, o: Partial<Row> = {}): Row {
  return { filing_id, submitted_at, confirmation_number: "", status: "submitted", due_date: "2026-12-01", ...o };
}

describe("findUnconfirmed", () => {
  it("returns old unconfirmed only", () => {
    const rows = [
      row("a", "2026-11-15 09:00:00"),
      row("b", "2026-11-15 09:00:00", { confirmation_number: "A-123456", status: "confirmed" }),
      row("c", "2026-11-18 08:00:00"), // under 24h old
    ];
    expect(findUnconfirmed(rows, NOW).map((r) => r.filing_id)).toEqual(["a"]);
  });

  it("is sorted by due date ascending", () => {
    const rows = [
      row("late", "2026-11-15 09:00:00", { due_date: "2026-12-20" }),
      row("soon", "2026-11-15 09:00:00", { due_date: "2026-11-28" }),
    ];
    expect(findUnconfirmed(rows, NOW).map((r) => r.filing_id)).toEqual(["soon", "late"]);
  });
});
