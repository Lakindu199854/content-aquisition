import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RunStoreRunBodyParams = {
  [key: string]: unknown;

  uuid?: string;

  script_id?: number;

  schedule_id?: number;

  status?: number;

  metadata?: Record<string, unknown>;

  std_out?: string;

  error?: string;
};

export type RunStoreRunParams = Pick<
  OperationParams<never, never, RunStoreRunBodyParams>,
  "options" | "body"
>;

export type RunStoreRunResponse = Record<string, unknown>;

export function runStoreRunUrlPath(params: Omit<RunStoreRunParams, "options">) {
  return createUrlPath<never, never>("/runs", params);
}

export async function runStoreRun(
  client: Fetcher,
  params: RunStoreRunParams,
): Promise<RunStoreRunResponse> {
  const url = runStoreRunUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
