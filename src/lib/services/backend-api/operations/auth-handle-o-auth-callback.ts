import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type AuthHandleOAuthCallbackBodyParams = {
  [key: string]: unknown;

  code: string;
};

export type AuthHandleOAuthCallbackParams = Pick<
  OperationParams<never, never, AuthHandleOAuthCallbackBodyParams>,
  "options" | "body"
>;

export type AuthHandleOAuthCallbackResponse = {
  [key: string]: unknown;

  message?: string;

  user?: Record<string, unknown>;

  access_token?: string;

  refresh_token?: string;

  token_type?: string;

  expires_in?: number;
};

export function authHandleOAuthCallbackUrlPath(
  params: Omit<AuthHandleOAuthCallbackParams, "options">,
) {
  return createUrlPath<never, never>("/v1/auth/callback", params);
}

export async function authHandleOAuthCallback(
  client: Fetcher,
  params: AuthHandleOAuthCallbackParams,
): Promise<AuthHandleOAuthCallbackResponse> {
  const url = authHandleOAuthCallbackUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
