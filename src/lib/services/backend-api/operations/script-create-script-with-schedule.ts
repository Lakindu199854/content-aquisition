import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ScriptCreateScriptWithScheduleBodyParams = {
  [key: string]: unknown;

  script: {
    [key: string]: unknown;

    project_id?: number;

    scriptName?: string;

    url?: string;
    /**
     * Base64 encoded ZIP file
     */
    scriptFileContent?: string;

    entryName?: string;
  };

  schedule: {
    [key: string]: unknown;
    /**
     * @format date
     */
    startedFrom?: string;

    timezone?: string;

    recurrence?: string;
  };
};

export type ScriptCreateScriptWithScheduleParams = Pick<
  OperationParams<never, never, ScriptCreateScriptWithScheduleBodyParams>,
  "options" | "body"
>;

export type ScriptCreateScriptWithScheduleResponse = {
  [key: string]: unknown;

  status?: boolean;

  message?: string;
};

export function scriptCreateScriptWithScheduleUrlPath(
  params: Omit<ScriptCreateScriptWithScheduleParams, "options">,
) {
  return createUrlPath<never, never>("/v1/scripts", params);
}

export async function scriptCreateScriptWithSchedule(
  client: Fetcher,
  params: ScriptCreateScriptWithScheduleParams,
): Promise<ScriptCreateScriptWithScheduleResponse> {
  const url = scriptCreateScriptWithScheduleUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
