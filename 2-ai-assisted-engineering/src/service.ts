/** Submit a filing through its state adapter and record the outcome. */
import type { Adapter } from "./adapters";
import type { Transport } from "./fakes";
import { Status, type Filing } from "./models";

export function submitFiling(filing: Filing, adapter: Adapter, transport: Transport, maxAttempts = 3): Filing {
  while (filing.attempts < maxAttempts) {
    filing.attempts += 1;
    const response = transport.post(adapter.endpoint, adapter.buildRequest(filing));
    const result = adapter.parseResponse(response);

    if (result.ok) {
      filing.status = Status.Submitted;
      filing.confirmationNumber = result.confirmationNumber ?? null;
      filing.lastError = null;
      return filing;
    }

    filing.lastError = result.detail ?? null;
    if (!result.retryable) break;
  }

  filing.status = Status.Failed;
  return filing;
}
