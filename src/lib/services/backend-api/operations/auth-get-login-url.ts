import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type AuthGetLoginUrlParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type AuthGetLoginUrlResponse = {
  [key: string]: unknown;

  url?: string;
};

export function authGetLoginUrlUrlPath(
  params: Omit<AuthGetLoginUrlParams, "options">,
) {
  return createUrlPath<never, never>("/v1/auth/login", params);
}

export async function authGetLoginUrl(
  client: Fetcher,
  params: AuthGetLoginUrlParams,
): Promise<AuthGetLoginUrlResponse> {
  const url = authGetLoginUrlUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
