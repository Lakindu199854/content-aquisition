import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type UserDeleteUserPathParams = {
  [key: string]: unknown;

  id: number;
};

export type UserDeleteUserParams = Pick<
  OperationParams<UserDeleteUserPathParams, never, never>,
  "options" | "path"
>;

export type UserDeleteUserResponse = unknown;

export function userDeleteUserUrlPath(
  params: Omit<UserDeleteUserParams, "options">,
) {
  return createUrlPath<UserDeleteUserPathParams, never>(
    "/v1/users/{id}",
    params,
  );
}

export async function userDeleteUser(
  client: Fetcher,
  params: UserDeleteUserParams,
): Promise<UserDeleteUserResponse> {
  const url = userDeleteUserUrlPath(params);

  const response = await client(url, {
    method: "DELETE",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
