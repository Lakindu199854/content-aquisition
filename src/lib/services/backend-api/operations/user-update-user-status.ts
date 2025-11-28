import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type UserUpdateUserStatusPathParams = {
  [key: string]: unknown;

  id: number;
};

export type UserUpdateUserStatusBodyParams = {
  [key: string]: unknown;

  is_active: boolean;
};

export type UserUpdateUserStatusParams = Pick<
  OperationParams<
    UserUpdateUserStatusPathParams,
    never,
    UserUpdateUserStatusBodyParams
  >,
  "options" | "body" | "path"
>;

export type UserUpdateUserStatusResponse = unknown;

export function userUpdateUserStatusUrlPath(
  params: Omit<UserUpdateUserStatusParams, "options">,
) {
  return createUrlPath<UserUpdateUserStatusPathParams, never>(
    "/v1/users/{id}/status",
    params,
  );
}

export async function userUpdateUserStatus(
  client: Fetcher,
  params: UserUpdateUserStatusParams,
): Promise<UserUpdateUserStatusResponse> {
  const url = userUpdateUserStatusUrlPath(params);

  const response = await client(url, {
    method: "PATCH",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
