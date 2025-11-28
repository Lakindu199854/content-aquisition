import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type AuthRefreshExpiredAccessTokenBodyParams = {
  [key: string]: unknown;

  refresh_token: string;
};

export type AuthRefreshExpiredAccessTokenParams = Pick<
  OperationParams<never, never, AuthRefreshExpiredAccessTokenBodyParams>,
  "options" | "body"
>;

export type AuthRefreshExpiredAccessTokenResponse = {
  [key: string]: unknown;

  access_token?: string;

  refresh_token?: string;

  token_type?: string;

  expires_in?: number;
};

export function authRefreshExpiredAccessTokenUrlPath(
  params: Omit<AuthRefreshExpiredAccessTokenParams, "options">,
) {
  return createUrlPath<never, never>("/v1/auth/refresh", params);
}

export async function authRefreshExpiredAccessToken(
  client: Fetcher,
  params: AuthRefreshExpiredAccessTokenParams,
): Promise<AuthRefreshExpiredAccessTokenResponse> {
  const url = authRefreshExpiredAccessTokenUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
