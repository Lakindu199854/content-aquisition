import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ScriptUpdateScriptBodyParams = {
  [key: string]: unknown;

  script: {
    [key: string]: unknown;

    project_id?: number;

    script_id?: number;

    scriptName?: string;

    url?: string;
    /**
     * Base64 encoded ZIP file (optional)
     */
    scriptFileContent?: string;

    entryName?: string;

    scriptMetadata?: Record<string, unknown>;
  };
};

export type ScriptUpdateScriptParams = Pick<
  OperationParams<never, never, ScriptUpdateScriptBodyParams>,
  "options" | "body"
>;

export type ScriptUpdateScriptResponse = {
  [key: string]: unknown;

  status?: boolean;

  message?: string;
};

export function scriptUpdateScriptUrlPath(
  params: Omit<ScriptUpdateScriptParams, "options">,
) {
  return createUrlPath<never, never>("/v1/script/update", params);
}

export async function scriptUpdateScript(
  client: Fetcher,
  params: ScriptUpdateScriptParams,
): Promise<ScriptUpdateScriptResponse> {
  const url = scriptUpdateScriptUrlPath(params);

  const response = await client(url, {
    method: "PATCH",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
