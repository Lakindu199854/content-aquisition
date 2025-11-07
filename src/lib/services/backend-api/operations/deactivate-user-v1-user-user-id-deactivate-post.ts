import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type DeactivateUserV1UserUserIdDeactivatePostPathParams = {
  [key: string]: unknown;
  /**
   * User Id
   * @format uuid
   */
  user_id: string;
};

export type DeactivateUserV1UserUserIdDeactivatePostParams = Pick<
  OperationParams<DeactivateUserV1UserUserIdDeactivatePostPathParams, never, never>,
  'options' | 'path'
>;

export type DeactivateUserV1UserUserIdDeactivatePostResponse = schemas.UserResponse;

export function deactivateUserV1UserUserIdDeactivatePostUrlPath(
  params: Omit<DeactivateUserV1UserUserIdDeactivatePostParams, 'options'>,
) {
  return createUrlPath<DeactivateUserV1UserUserIdDeactivatePostPathParams, never>(
    '/v1/user/{user_id}/deactivate',
    params,
  );
}

export async function deactivateUserV1UserUserIdDeactivatePost(
  client: Fetcher,
  params: DeactivateUserV1UserUserIdDeactivatePostParams,
): Promise<DeactivateUserV1UserUserIdDeactivatePostResponse> {
  const url = deactivateUserV1UserUserIdDeactivatePostUrlPath(params);

  const response = await client(url, {
    method: 'POST',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
