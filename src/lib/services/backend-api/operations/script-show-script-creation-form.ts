import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ScriptShowScriptCreationFormParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type ScriptShowScriptCreationFormResponse = unknown;

export function scriptShowScriptCreationFormUrlPath(
  params: Omit<ScriptShowScriptCreationFormParams, "options">,
) {
  return createUrlPath<never, never>("/v1/scripts/create", params);
}

export async function scriptShowScriptCreationForm(
  client: Fetcher,
  params: ScriptShowScriptCreationFormParams,
): Promise<ScriptShowScriptCreationFormResponse> {
  const url = scriptShowScriptCreationFormUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
