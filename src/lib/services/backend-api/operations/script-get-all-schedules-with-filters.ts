import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ScriptGetAllSchedulesWithFiltersQueryParams = {
  [key: string]: unknown;

  status?: "STOPPED";
  /**
   * @default 10
   */
  per_page?: number;
};

export type ScriptGetAllSchedulesWithFiltersParams = Pick<
  OperationParams<never, ScriptGetAllSchedulesWithFiltersQueryParams, never>,
  "options" | "query"
>;

export type ScriptGetAllSchedulesWithFiltersResponse = Record<string, unknown>;

export function scriptGetAllSchedulesWithFiltersUrlPath(
  params: Omit<ScriptGetAllSchedulesWithFiltersParams, "options">,
) {
  return createUrlPath<never, ScriptGetAllSchedulesWithFiltersQueryParams>(
    "/v1/schedules",
    params,
  );
}

export async function scriptGetAllSchedulesWithFilters(
  client: Fetcher,
  params: ScriptGetAllSchedulesWithFiltersParams,
): Promise<ScriptGetAllSchedulesWithFiltersResponse> {
  const url = scriptGetAllSchedulesWithFiltersUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
