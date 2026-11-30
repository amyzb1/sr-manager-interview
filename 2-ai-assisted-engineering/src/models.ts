/** Core data types for the filing service. */

export enum Status {
  Pending = "pending", // not sent yet
  Submitted = "submitted", // sent to the state, waiting on confirmation
  Confirmed = "confirmed", // state returned a confirmation number
  Failed = "failed", // gave up after retries
}

export interface Filing {
  filingId: string;
  state: string;
  entityName: string;
  dueDate: string; // YYYY-MM-DD
  status: Status;
  confirmationNumber: string | null;
  attempts: number;
  lastError: string | null;
}

export interface PortalResponse {
  statusCode: number;
  body: string;
}

export interface ParseResult {
  ok: boolean;
  confirmationNumber?: string | null;
  retryable?: boolean;
  detail?: string;
}

export function newFiling(filingId: string, state: string, entityName: string, dueDate: string): Filing {
  return {
    filingId,
    state,
    entityName,
    dueDate,
    status: Status.Pending,
    confirmationNumber: null,
    attempts: 0,
    lastError: null,
  };
}
