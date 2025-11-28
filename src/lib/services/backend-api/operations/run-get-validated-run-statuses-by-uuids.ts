import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RunGetValidatedRunStatusesByUuidsBodyParams = {
  [key: string]: unknown;

  ids: Array<string>;
};

export type RunGetValidatedRunStatusesByUuidsParams = Pick<
  OperationParams<never, never, RunGetValidatedRunStatusesByUuidsBodyParams>,
  "options" | "body"
>;

export type RunGetValidatedRunStatusesByUuidsResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Array<Record<string, unknown>>;
};

export function runGetValidatedRunStatusesByUuidsUrlPath(
  params: Omit<RunGetValidatedRunStatusesByUuidsParams, "options">,
) {
  return createUrlPath<never, never>("/v1/runs/status-by-ids", params);
}

export async function runGetValidatedRunStatusesByUuids(
  client: Fetcher,
  params: RunGetValidatedRunStatusesByUuidsParams,
): Promise<RunGetValidatedRunStatusesByUuidsResponse> {
  const url = runGetValidatedRunStatusesByUuidsUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
