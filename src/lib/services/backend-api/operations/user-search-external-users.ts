import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type UserSearchExternalUsersQueryParams = {
  [key: string]: unknown;

  term: string;
};

export type UserSearchExternalUsersParams = Pick<
  OperationParams<never, UserSearchExternalUsersQueryParams, never>,
  "options" | "query"
>;

export type UserSearchExternalUsersResponse = unknown;

export function userSearchExternalUsersUrlPath(
  params: Omit<UserSearchExternalUsersParams, "options">,
) {
  return createUrlPath<never, UserSearchExternalUsersQueryParams>(
    "/v1/users/search",
    params,
  );
}

export async function userSearchExternalUsers(
  client: Fetcher,
  params: UserSearchExternalUsersParams,
): Promise<UserSearchExternalUsersResponse> {
  const url = userSearchExternalUsersUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
