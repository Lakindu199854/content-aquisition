import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';

export type RefreshTokenV1AuthRefreshTokenPostParams = Pick<OperationParams<never, never, never>, 'options'>;

export type RefreshTokenV1AuthRefreshTokenPostResponse = unknown;

export function refreshTokenV1AuthRefreshTokenPostUrlPath(
  params: Omit<RefreshTokenV1AuthRefreshTokenPostParams, 'options'>,
) {
  return createUrlPath<never, never>('/v1/auth/refresh-token', params);
}

export async function refreshTokenV1AuthRefreshTokenPost(
  client: Fetcher,
  params: RefreshTokenV1AuthRefreshTokenPostParams,
): Promise<RefreshTokenV1AuthRefreshTokenPostResponse> {
  const url = refreshTokenV1AuthRefreshTokenPostUrlPath(params);

  const response = await client(url, {
    method: 'POST',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
