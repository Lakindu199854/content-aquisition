import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type ActivateUserV1UserUserIdActivatePostPathParams = {
  [key: string]: unknown;
  /**
   * User Id
   * @format uuid
   */
  user_id: string;
};

export type ActivateUserV1UserUserIdActivatePostParams = Pick<
  OperationParams<ActivateUserV1UserUserIdActivatePostPathParams, never, never>,
  'options' | 'path'
>;

export type ActivateUserV1UserUserIdActivatePostResponse = schemas.UserResponse;

export function activateUserV1UserUserIdActivatePostUrlPath(
  params: Omit<ActivateUserV1UserUserIdActivatePostParams, 'options'>,
) {
  return createUrlPath<ActivateUserV1UserUserIdActivatePostPathParams, never>('/v1/user/{user_id}/activate', params);
}

export async function activateUserV1UserUserIdActivatePost(
  client: Fetcher,
  params: ActivateUserV1UserUserIdActivatePostParams,
): Promise<ActivateUserV1UserUserIdActivatePostResponse> {
  const url = activateUserV1UserUserIdActivatePostUrlPath(params);

  const response = await client(url, {
    method: 'POST',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
