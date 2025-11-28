import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type RunGetRunByUuidPathParams = {
  [key: string]: unknown;
  /**
   * @format uuid
   */
  uuid: string;
};

export type RunGetRunByUuidParams = Pick<
  OperationParams<RunGetRunByUuidPathParams, never, never>,
  "options" | "path"
>;

export type RunGetRunByUuidResponse = {
  [key: string]: unknown;

  message?: string;

  data?: Record<string, unknown>;
};

export function runGetRunByUuidUrlPath(
  params: Omit<RunGetRunByUuidParams, "options">,
) {
  return createUrlPath<RunGetRunByUuidPathParams, never>(
    "/v1/runs/{uuid}",
    params,
  );
}

export async function runGetRunByUuid(
  client: Fetcher,
  params: RunGetRunByUuidParams,
): Promise<RunGetRunByUuidResponse> {
  const url = runGetRunByUuidUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
