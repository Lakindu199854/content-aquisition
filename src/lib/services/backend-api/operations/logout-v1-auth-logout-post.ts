import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type LogoutV1AuthLogoutPostParams = Pick<OperationParams<never, never, never>, 'options'>;

export type LogoutV1AuthLogoutPostResponse = schemas.LogOut;

export function logoutV1AuthLogoutPostUrlPath(params: Omit<LogoutV1AuthLogoutPostParams, 'options'>) {
  return createUrlPath<never, never>('/v1/auth/logout', params);
}

export async function logoutV1AuthLogoutPost(
  client: Fetcher,
  params: LogoutV1AuthLogoutPostParams,
): Promise<LogoutV1AuthLogoutPostResponse> {
  const url = logoutV1AuthLogoutPostUrlPath(params);

  const response = await client(url, {
    method: 'POST',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
