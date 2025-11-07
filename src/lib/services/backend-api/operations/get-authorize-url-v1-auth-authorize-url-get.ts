import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetAuthorizeUrlV1AuthAuthorizeUrlGetParams = Pick<OperationParams<never, never, never>, 'options'>;

export type GetAuthorizeUrlV1AuthAuthorizeUrlGetResponse = schemas.AuthUrl;

export function getAuthorizeUrlV1AuthAuthorizeUrlGetUrlPath(
  params: Omit<GetAuthorizeUrlV1AuthAuthorizeUrlGetParams, 'options'>,
) {
  return createUrlPath<never, never>('/v1/auth/authorize-url', params);
}

export async function getAuthorizeUrlV1AuthAuthorizeUrlGet(
  client: Fetcher,
  params: GetAuthorizeUrlV1AuthAuthorizeUrlGetParams,
): Promise<GetAuthorizeUrlV1AuthAuthorizeUrlGetResponse> {
  const url = getAuthorizeUrlV1AuthAuthorizeUrlGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
