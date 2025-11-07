import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type OauthCallbackV1AuthOauthCallbackGetQueryParams = {
  [key: string]: unknown;

  code?: string | null;

  state?: string | null;

  error?: string | null;
};

export type OauthCallbackV1AuthOauthCallbackGetParams = Pick<
  OperationParams<never, OauthCallbackV1AuthOauthCallbackGetQueryParams, never>,
  'options' | 'query'
>;

export type OauthCallbackV1AuthOauthCallbackGetResponse = schemas.OAuthCallbackResponse;

export function oauthCallbackV1AuthOauthCallbackGetUrlPath(
  params: Omit<OauthCallbackV1AuthOauthCallbackGetParams, 'options'>,
) {
  return createUrlPath<never, OauthCallbackV1AuthOauthCallbackGetQueryParams>('/v1/auth/oauth-callback', params);
}

export async function oauthCallbackV1AuthOauthCallbackGet(
  client: Fetcher,
  params: OauthCallbackV1AuthOauthCallbackGetParams,
): Promise<OauthCallbackV1AuthOauthCallbackGetResponse> {
  const url = oauthCallbackV1AuthOauthCallbackGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
