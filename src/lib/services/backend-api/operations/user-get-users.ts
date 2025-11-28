import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type UserGetUsersParams = Pick<
  OperationParams<never, never, never>,
  "options"
>;

export type UserGetUsersResponse = unknown;

export function userGetUsersUrlPath(
  params: Omit<UserGetUsersParams, "options">,
) {
  return createUrlPath<never, never>("/v1/users", params);
}

export async function userGetUsers(
  client: Fetcher,
  params: UserGetUsersParams,
): Promise<UserGetUsersResponse> {
  const url = userGetUsersUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
