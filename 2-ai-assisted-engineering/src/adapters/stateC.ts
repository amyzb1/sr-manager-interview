/** State C portal: XML in, XML out. Replies ACCEPTED (with an id) or QUEUED (id comes later). */
import type { Filing, ParseResult, PortalResponse } from "../models";
import type { Adapter } from "./base";

export const stateC: Adapter = {
  state: "C",
  endpoint: "https://efile.state-c.example/submit",

  buildRequest(filing: Filing) {
    return { xml: `<Filing><Ref>${filing.filingId}</Ref><Entity>${filing.entityName}</Entity></Filing>` };
  },

  parseResponse(response: PortalResponse): ParseResult {
    if (response.statusCode >= 500) {
      return { ok: false, retryable: true, detail: `server error ${response.statusCode}` };
    }
    if (response.statusCode !== 200) {
      return { ok: false, detail: `rejected ${response.statusCode}` };
    }
    const match = /<ConfirmationId>([^<]+)<\/ConfirmationId>/.exec(response.body);
    return { ok: true, confirmationNumber: match ? match[1] : null };
  },
};
