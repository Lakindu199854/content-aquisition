import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';

export type DeleteUserV1UserUserIdDeletePathParams = {
  [key: string]: unknown;
  /**
   * User Id
   * @format uuid
   */
  user_id: string;
};

export type DeleteUserV1UserUserIdDeleteParams = Pick<
  OperationParams<DeleteUserV1UserUserIdDeletePathParams, never, never>,
  'options' | 'path'
>;

export type DeleteUserV1UserUserIdDeleteResponse = unknown;

export function deleteUserV1UserUserIdDeleteUrlPath(params: Omit<DeleteUserV1UserUserIdDeleteParams, 'options'>) {
  return createUrlPath<DeleteUserV1UserUserIdDeletePathParams, never>('/v1/user/{user_id}', params);
}

export async function deleteUserV1UserUserIdDelete(
  client: Fetcher,
  params: DeleteUserV1UserUserIdDeleteParams,
): Promise<DeleteUserV1UserUserIdDeleteResponse> {
  const url = deleteUserV1UserUserIdDeleteUrlPath(params);

  const response = await client(url, {
    method: 'DELETE',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
