import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type AuthLogoutUserParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type AuthLogoutUserResponse = {
  [key: string]: unknown;

  message?: string;
};

export function authLogoutUserUrlPath(
  params: Omit<AuthLogoutUserParams, "options">,
) {
  return createUrlPath<never, never>("/v1/logout", params);
}

export async function authLogoutUser(
  client: Fetcher,
  params: AuthLogoutUserParams,
): Promise<AuthLogoutUserResponse> {
  const url = authLogoutUserUrlPath(params);

  const response = await client(url, {
    method: "POST",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
