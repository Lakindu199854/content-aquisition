import type { Fetcher } from '@straw-hat/fetcher';
import { getRequestBody, getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type UpdateUserV1UserUserIdPutPathParams = {
  [key: string]: unknown;
  /**
   * User Id
   * @format uuid
   */
  user_id: string;
};

export type UpdateUserV1UserUserIdPutBodyParams = schemas.UpdateUser;

export type UpdateUserV1UserUserIdPutParams = Pick<
  OperationParams<UpdateUserV1UserUserIdPutPathParams, never, UpdateUserV1UserUserIdPutBodyParams>,
  'options' | 'body' | 'path'
>;

export type UpdateUserV1UserUserIdPutResponse = schemas.UserResponse;

export function updateUserV1UserUserIdPutUrlPath(params: Omit<UpdateUserV1UserUserIdPutParams, 'options'>) {
  return createUrlPath<UpdateUserV1UserUserIdPutPathParams, never>('/v1/user/{user_id}', params);
}

export async function updateUserV1UserUserIdPut(
  client: Fetcher,
  params: UpdateUserV1UserUserIdPutParams,
): Promise<UpdateUserV1UserUserIdPutResponse> {
  const url = updateUserV1UserUserIdPutUrlPath(params);

  const response = await client(url, {
    method: 'PUT',
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
