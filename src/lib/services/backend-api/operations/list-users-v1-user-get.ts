import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type ListUsersV1UserGetQueryParams = {
  [key: string]: unknown;
  /**
   * Skip
   * Number of users to skip
   */
  skip?: number;
  /**
   * Limit
   * Maximum number of users to return
   * @default 50
   * @maximum 100
   * @minimum 1
   */
  limit?: number;

  is_active?: boolean | null;
};

export type ListUsersV1UserGetParams = Pick<
  OperationParams<never, ListUsersV1UserGetQueryParams, never>,
  'options' | 'query'
>;

export type ListUsersV1UserGetResponse = schemas.UserList;

export function listUsersV1UserGetUrlPath(params: Omit<ListUsersV1UserGetParams, 'options'>) {
  return createUrlPath<never, ListUsersV1UserGetQueryParams>('/v1/user/', params);
}

export async function listUsersV1UserGet(
  client: Fetcher,
  params: ListUsersV1UserGetParams,
): Promise<ListUsersV1UserGetResponse> {
  const url = listUsersV1UserGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
