import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type SupportGetAllAvailableTimezonesParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type SupportGetAllAvailableTimezonesResponse = {
  [key: string]: unknown;

  status?: string;

  data?: Array<string>;
};

export function supportGetAllAvailableTimezonesUrlPath(
  params: Omit<SupportGetAllAvailableTimezonesParams, "options">,
) {
  return createUrlPath<never, never>("/v1/support/timezones", params);
}

export async function supportGetAllAvailableTimezones(
  client: Fetcher,
  params: SupportGetAllAvailableTimezonesParams,
): Promise<SupportGetAllAvailableTimezonesResponse> {
  const url = supportGetAllAvailableTimezonesUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
