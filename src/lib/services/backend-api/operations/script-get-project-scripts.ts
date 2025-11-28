import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ScriptGetProjectScriptsPathParams = {
  [key: string]: unknown;

  project_id: number;
};

export type ScriptGetProjectScriptsParams = Pick<
  OperationParams<ScriptGetProjectScriptsPathParams, never, never>,
  "options" | "path"
>;

export type ScriptGetProjectScriptsResponse = Array<Record<string, unknown>>;

export function scriptGetProjectScriptsUrlPath(
  params: Omit<ScriptGetProjectScriptsParams, "options">,
) {
  return createUrlPath<ScriptGetProjectScriptsPathParams, never>(
    "/v1/script/{project_id}/list",
    params,
  );
}

export async function scriptGetProjectScripts(
  client: Fetcher,
  params: ScriptGetProjectScriptsParams,
): Promise<ScriptGetProjectScriptsResponse> {
  const url = scriptGetProjectScriptsUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
