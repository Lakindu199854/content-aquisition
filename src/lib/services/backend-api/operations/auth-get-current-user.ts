import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type AuthGetCurrentUserParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type AuthGetCurrentUserResponse = {
  [key: string]: unknown;

  status?: string;

  message?: string;

  data?: {
    [key: string]: unknown;

    user?: Record<string, unknown>;

    projects?: Array<Record<string, unknown>>;
  };
};

export function authGetCurrentUserUrlPath(
  params: Omit<AuthGetCurrentUserParams, "options">,
) {
  return createUrlPath<never, never>("/v1/me", params);
}

export async function authGetCurrentUser(
  client: Fetcher,
  params: AuthGetCurrentUserParams,
): Promise<AuthGetCurrentUserResponse> {
  const url = authGetCurrentUserUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
