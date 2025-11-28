import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RunCheckDuplicateRunsBodyParams = {
  [key: string]: unknown;

  project_id: number;

  script_name: string;

  hash: Array<string>;
};

export type RunCheckDuplicateRunsParams = Pick<
  OperationParams<never, never, RunCheckDuplicateRunsBodyParams>,
  "options" | "body"
>;

export type RunCheckDuplicateRunsResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Array<Record<string, unknown>>;
};

export function runCheckDuplicateRunsUrlPath(
  params: Omit<RunCheckDuplicateRunsParams, "options">,
) {
  return createUrlPath<never, never>("/v1/runs/check-duplicate", params);
}

export async function runCheckDuplicateRuns(
  client: Fetcher,
  params: RunCheckDuplicateRunsParams,
): Promise<RunCheckDuplicateRunsResponse> {
  const url = runCheckDuplicateRunsUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
