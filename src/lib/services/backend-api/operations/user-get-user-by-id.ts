import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type UserGetUserByIdPathParams = {
  [key: string]: unknown;

  id: number;
};

export type UserGetUserByIdParams = Pick<
  OperationParams<UserGetUserByIdPathParams, never, never>,
  "options" | "path"
>;

export type UserGetUserByIdResponse = unknown;

export function userGetUserByIdUrlPath(
  params: Omit<UserGetUserByIdParams, "options">,
) {
  return createUrlPath<UserGetUserByIdPathParams, never>(
    "/v1/users/{id}",
    params,
  );
}

export async function userGetUserById(
  client: Fetcher,
  params: UserGetUserByIdParams,
): Promise<UserGetUserByIdResponse> {
  const url = userGetUserByIdUrlPath(params);

  const response = await client(url, {
    method: "GET",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
