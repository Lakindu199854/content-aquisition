import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RunGetFilesForRunPathParams = {
  [key: string]: unknown;
  /**
   * @format uuid
   */
  uuid: string;
};

export type RunGetFilesForRunParams = Pick<
  OperationParams<RunGetFilesForRunPathParams, never, never>,
  "options" | "path"
>;

export type RunGetFilesForRunResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Array<Record<string, unknown>>;
};

export function runGetFilesForRunUrlPath(
  params: Omit<RunGetFilesForRunParams, "options">,
) {
  return createUrlPath<RunGetFilesForRunPathParams, never>(
    "/v1/runs/{uuid}/files",
    params,
  );
}

export async function runGetFilesForRun(
  client: Fetcher,
  params: RunGetFilesForRunParams,
): Promise<RunGetFilesForRunResponse> {
  const url = runGetFilesForRunUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
