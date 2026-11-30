/** State B portal: JSON in, JSON out. */
import type { Filing, ParseResult, PortalResponse } from "../models";
import type { Adapter } from "./base";

export const stateB: Adapter = {
  state: "B",
  endpoint: "https://api.state-b.example/v2/filings",

  buildRequest(filing: Filing) {
    return { entityName: filing.entityName, reference: filing.filingId, dueDate: filing.dueDate };
  },

  parseResponse(response: PortalResponse): ParseResult {
    if (response.statusCode >= 500) {
      return { ok: false, retryable: true, detail: `server error ${response.statusCode}` };
    }
    if (response.statusCode !== 200) {
      return { ok: false, detail: `rejected ${response.statusCode}` };
    }
    let payload: { confirmation_id?: string };
    try {
      payload = JSON.parse(response.body);
    } catch {
      return { ok: false, retryable: true, detail: "invalid json" };
    }
    if (!payload.confirmation_id) {
      return { ok: false, retryable: true, detail: "no confirmation_id" };
    }
    return { ok: true, confirmationNumber: payload.confirmation_id };
  },
};
