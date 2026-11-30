/**
 * Replays recorded portal replies so nothing here touches a real state.
 * Fixture format: first line "HTTP <code>", second line blank, then the body.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { PortalResponse } from "./models";

const FIXTURES = join(dirname(fileURLToPath(import.meta.url)), "..", "fixtures");

export interface Transport {
  post(endpoint: string, payload: Record<string, string>): PortalResponse;
}

export class ReplayTransport implements Transport {
  private queue: string[];
  calls: Array<[string, Record<string, string>]> = [];

  constructor(...fixtureNames: string[]) {
    this.queue = [...fixtureNames];
  }

  post(endpoint: string, payload: Record<string, string>): PortalResponse {
    this.calls.push([endpoint, payload]);
    const name = this.queue.length > 1 ? this.queue.shift()! : this.queue[0];
    const lines = readFileSync(join(FIXTURES, name), "utf8").split("\n");
    return { statusCode: Number(lines[0].split(" ")[1]), body: lines.slice(2).join("\n").trim() };
  }
}
