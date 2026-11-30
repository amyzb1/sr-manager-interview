/** State A portal: HTML form post, HTML reply. */
import type { Filing, ParseResult, PortalResponse } from "../models";
import type { Adapter } from "./base";

const CONFIRMATION_RE = /Confirmation Number:\s*([A-Z]-\d{6})/;

export const stateA: Adapter = {
  state: "A",
  endpoint: "https://portal.state-a.example/annual-report/submit",

  buildRequest(filing: Filing) {
    return { entity: filing.entityName, filing_ref: filing.filingId, due: filing.dueDate };
  },

  parseResponse(response: PortalResponse): ParseResult {
    if (response.statusCode === 200) {
      const match = CONFIRMATION_RE.exec(response.body);
      return { ok: true, confirmationNumber: match ? match[1] : null };
    }
    if (response.statusCode >= 500) {
      return { ok: false, retryable: true, detail: `server error ${response.statusCode}` };
    }
    return { ok: false, detail: `rejected ${response.statusCode}` };
  },
};
