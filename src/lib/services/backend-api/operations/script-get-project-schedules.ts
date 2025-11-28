import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ScriptGetProjectSchedulesPathParams = {
  [key: string]: unknown;

  id: number;
};

export type ScriptGetProjectSchedulesQueryParams = {
  [key: string]: unknown;

  page?: number;

  per_page?: number;

  status?: "STOPPED";
};

export type ScriptGetProjectSchedulesParams = Pick<
  OperationParams<
    ScriptGetProjectSchedulesPathParams,
    ScriptGetProjectSchedulesQueryParams,
    never
  >,
  "options" | "path" | "query"
>;

export type ScriptGetProjectSchedulesResponse = Record<string, unknown>;

export function scriptGetProjectSchedulesUrlPath(
  params: Omit<ScriptGetProjectSchedulesParams, "options">,
) {
  return createUrlPath<
    ScriptGetProjectSchedulesPathParams,
    ScriptGetProjectSchedulesQueryParams
  >("/v1/projects/{id}/schedules", params);
}

export async function scriptGetProjectSchedules(
  client: Fetcher,
  params: ScriptGetProjectSchedulesParams,
): Promise<ScriptGetProjectSchedulesResponse> {
  const url = scriptGetProjectSchedulesUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
