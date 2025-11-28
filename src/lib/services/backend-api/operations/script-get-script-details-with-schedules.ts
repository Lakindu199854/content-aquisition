import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ScriptGetScriptDetailsWithSchedulesPathParams = {
  [key: string]: unknown;

  script_id: number;
};

export type ScriptGetScriptDetailsWithSchedulesParams = Pick<
  OperationParams<ScriptGetScriptDetailsWithSchedulesPathParams, never, never>,
  "options" | "path"
>;

export type ScriptGetScriptDetailsWithSchedulesResponse = {
  [key: string]: unknown;

  status?: boolean;

  data?: Record<string, unknown>;
};

export function scriptGetScriptDetailsWithSchedulesUrlPath(
  params: Omit<ScriptGetScriptDetailsWithSchedulesParams, "options">,
) {
  return createUrlPath<ScriptGetScriptDetailsWithSchedulesPathParams, never>(
    "/v1/scripts/{script_id}",
    params,
  );
}

export async function scriptGetScriptDetailsWithSchedules(
  client: Fetcher,
  params: ScriptGetScriptDetailsWithSchedulesParams,
): Promise<ScriptGetScriptDetailsWithSchedulesResponse> {
  const url = scriptGetScriptDetailsWithSchedulesUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
