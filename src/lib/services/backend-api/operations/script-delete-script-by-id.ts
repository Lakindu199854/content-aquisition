import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ScriptDeleteScriptByIdPathParams = {
  [key: string]: unknown;

  id: number;
};

export type ScriptDeleteScriptByIdParams = Pick<
  OperationParams<ScriptDeleteScriptByIdPathParams, never, never>,
  "options" | "path"
>;

export type ScriptDeleteScriptByIdResponse = unknown;

export function scriptDeleteScriptByIdUrlPath(
  params: Omit<ScriptDeleteScriptByIdParams, "options">,
) {
  return createUrlPath<ScriptDeleteScriptByIdPathParams, never>(
    "/v1/scripts/{id}",
    params,
  );
}

export async function scriptDeleteScriptById(
  client: Fetcher,
  params: ScriptDeleteScriptByIdParams,
): Promise<ScriptDeleteScriptByIdResponse> {
  const url = scriptDeleteScriptByIdUrlPath(params);

  const response = await client(url, {
    method: "DELETE",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
