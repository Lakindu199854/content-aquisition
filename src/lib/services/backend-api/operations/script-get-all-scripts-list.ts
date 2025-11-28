import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ScriptGetAllScriptsListParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type ScriptGetAllScriptsListResponse = Array<Record<string, unknown>>;

export function scriptGetAllScriptsListUrlPath(
  params: Omit<ScriptGetAllScriptsListParams, "options">,
) {
  return createUrlPath<never, never>("/v1/scripts", params);
}

export async function scriptGetAllScriptsList(
  client: Fetcher,
  params: ScriptGetAllScriptsListParams,
): Promise<ScriptGetAllScriptsListResponse> {
  const url = scriptGetAllScriptsListUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
