import type { Fetcher } from "@straw-hat/fetcher";
import { getRequestBody, getResponseBody } from "@straw-hat/fetcher";
import { createUrlPath, OperationParams } from "@straw-hat/fetcher/openapi";

export type UserImportUserFromExternalSystemToLocalDatabaseBodyParams = {
  [key: string]: unknown;
  /**
   * External user ID to import
   */
  id: string;
};

export type UserImportUserFromExternalSystemToLocalDatabaseParams = Pick<
  OperationParams<
    never,
    never,
    UserImportUserFromExternalSystemToLocalDatabaseBodyParams
  >,
  "options" | "body"
>;

export type UserImportUserFromExternalSystemToLocalDatabaseResponse = {
  [key: string]: unknown;

  id?: number;

  external_id?: string;

  name?: string;

  email?: string;

  role?: string;

  status?: string;

  is_active?: boolean;

  created_by?: number;
  /**
   * @format date-time
   */
  created_at?: string;
  /**
   * @format date-time
   */
  updated_at?: string;
};

export function userImportUserFromExternalSystemToLocalDatabaseUrlPath(
  params: Omit<
    UserImportUserFromExternalSystemToLocalDatabaseParams,
    "options"
  >,
) {
  return createUrlPath<never, never>("/v1/users/import", params);
}

export async function userImportUserFromExternalSystemToLocalDatabase(
  client: Fetcher,
  params: UserImportUserFromExternalSystemToLocalDatabaseParams,
): Promise<UserImportUserFromExternalSystemToLocalDatabaseResponse> {
  const url = userImportUserFromExternalSystemToLocalDatabaseUrlPath(params);

  const response = await client(url, {
    method: "POST",
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
