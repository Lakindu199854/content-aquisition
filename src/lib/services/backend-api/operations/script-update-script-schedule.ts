import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type ScriptUpdateScriptScheduleBodyParams = {
  [key: string]: unknown;

  schedule_id: number;

  schedule: {
    [key: string]: unknown;
    /**
     * @format date
     */
    startedFrom?: string;

    timezone?: string;

    recurrence?: "daily" | "weekly" | "monthly";

    time?: Array<string>;
  };
};

export type ScriptUpdateScriptScheduleParams = Pick<
  OperationParams<never, never, ScriptUpdateScriptScheduleBodyParams>,
  "options" | "body"
>;

export type ScriptUpdateScriptScheduleResponse = {
  [key: string]: unknown;

  status?: boolean;

  message?: string;
};

export function scriptUpdateScriptScheduleUrlPath(
  params: Omit<ScriptUpdateScriptScheduleParams, "options">,
) {
  return createUrlPath<never, never>("/v1/script/schedule/update", params);
}

export async function scriptUpdateScriptSchedule(
  client: Fetcher,
  params: ScriptUpdateScriptScheduleParams,
): Promise<ScriptUpdateScriptScheduleResponse> {
  const url = scriptUpdateScriptScheduleUrlPath(params);

  const response = await client(url, {
    method: "PATCH",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
