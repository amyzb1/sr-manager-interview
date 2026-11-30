import { describe, expect, it } from "vitest";
import { ADAPTERS } from "../src/adapters";
import { ReplayTransport } from "../src/fakes";
import { newFiling, Status } from "../src/models";
import { submitFiling } from "../src/service";

function run(state: string, ...fixtures: string[]) {
  const filing = newFiling("F1", state, "Acme Holdings LLC", "2026-12-01");
  return submitFiling(filing, ADAPTERS[state], new ReplayTransport(...fixtures));
}

describe("happy paths (these pass today)", () => {
  it("state A success records confirmation", () => {
    expect(run("A", "state_a_success.txt").confirmationNumber).toBe("A-482913");
  });
  it("state B success records confirmation", () => {
    expect(run("B", "state_b_success.txt").confirmationNumber).toBe("B-77120045");
  });
  it("state C accepted records confirmation", () => {
    expect(run("C", "state_c_accepted.txt").confirmationNumber).toBe("C-2026-0031877");
  });
  it("state A 503 is retried then fails", () => {
    const f = run("A", "state_a_503.txt");
    expect(f.status).toBe(Status.Failed);
    expect(f.attempts).toBe(3);
  });
});

describe("the behavior we want (these fail today)", () => {
  it("state A maintenance page is not a successful filing", () => {
    const f = run("A", "state_a_maintenance.txt", "state_a_success.txt");
    // Maintenance page must be retried, and the second attempt confirms.
    expect(f.confirmationNumber).toBe("A-482913");
    expect(f.attempts).toBe(2);
  });
  it("state A maintenance forever ends failed, not submitted", () => {
    const f = run("A", "state_a_maintenance.txt");
    expect(f.status).toBe(Status.Failed);
    expect(f.confirmationNumber).toBeNull();
  });
  it("state C queued is not submitted with a confirmation gap", () => {
    const f = run("C", "state_c_queued.txt");
    expect(f.status !== Status.Submitted || f.confirmationNumber !== null).toBe(true);
  });
});
