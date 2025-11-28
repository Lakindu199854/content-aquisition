import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RunGetBulkRunStatusesBodyParams = {
  [key: string]: unknown;

  uuids?: Array<string>;
};

export type RunGetBulkRunStatusesParams = Pick<
  OperationParams<never, never, RunGetBulkRunStatusesBodyParams>,
  "options" | "body"
>;

export type RunGetBulkRunStatusesResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Array<Record<string, unknown>>;
};

export function runGetBulkRunStatusesUrlPath(
  params: Omit<RunGetBulkRunStatusesParams, "options">,
) {
  return createUrlPath<never, never>("/v1/runs/statuses", params);
}

export async function runGetBulkRunStatuses(
  client: Fetcher,
  params: RunGetBulkRunStatusesParams,
): Promise<RunGetBulkRunStatusesResponse> {
  const url = runGetBulkRunStatusesUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
