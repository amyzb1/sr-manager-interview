import type { Filing, ParseResult, PortalResponse } from "../models";

/** One adapter per state portal. Knows how to build a request and read the reply. */
export interface Adapter {
  state: string;
  endpoint: string;
  buildRequest(filing: Filing): Record<string, string>;
  parseResponse(response: PortalResponse): ParseResult;
}
