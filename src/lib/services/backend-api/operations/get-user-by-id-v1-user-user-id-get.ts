import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetUserByIdV1UserUserIdGetPathParams = {
  [key: string]: unknown;
  /**
   * User Id
   * @format uuid
   */
  user_id: string;
};

export type GetUserByIdV1UserUserIdGetParams = Pick<
  OperationParams<GetUserByIdV1UserUserIdGetPathParams, never, never>,
  'options' | 'path'
>;

export type GetUserByIdV1UserUserIdGetResponse = schemas.UserResponse;

export function getUserByIdV1UserUserIdGetUrlPath(params: Omit<GetUserByIdV1UserUserIdGetParams, 'options'>) {
  return createUrlPath<GetUserByIdV1UserUserIdGetPathParams, never>('/v1/user/{user_id}', params);
}

export async function getUserByIdV1UserUserIdGet(
  client: Fetcher,
  params: GetUserByIdV1UserUserIdGetParams,
): Promise<GetUserByIdV1UserUserIdGetResponse> {
  const url = getUserByIdV1UserUserIdGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
