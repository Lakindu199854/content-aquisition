import type { Fetcher } from "@straw-hat/fetcher";
import { getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type UserActivateUserAccountAccessPathParams = {
  [key: string]: unknown;

  id: number;
};

export type UserActivateUserAccountAccessParams = Pick<
  OperationParams<UserActivateUserAccountAccessPathParams, never, never>,
  "options" | "path"
>;

export type UserActivateUserAccountAccessResponse = {
  [key: string]: unknown;

  id?: number;

  name?: string;

  is_active?: boolean;
};

export function userActivateUserAccountAccessUrlPath(
  params: Omit<UserActivateUserAccountAccessParams, "options">,
) {
  return createUrlPath<UserActivateUserAccountAccessPathParams, never>(
    "/v1/users/{id}/activate",
    params,
  );
}

export async function userActivateUserAccountAccess(
  client: Fetcher,
  params: UserActivateUserAccountAccessParams,
): Promise<UserActivateUserAccountAccessResponse> {
  const url = userActivateUserAccountAccessUrlPath(params);

  const response = await client(url, {
    method: "POST",

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
