import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetMeV1AuthMeGetParams = Pick<OperationParams<never, never, never>, 'options'>;

export type GetMeV1AuthMeGetResponse = schemas.AuthUser;

export function getMeV1AuthMeGetUrlPath(params: Omit<GetMeV1AuthMeGetParams, 'options'>) {
  return createUrlPath<never, never>('/v1/auth/me', params);
}

export async function getMeV1AuthMeGet(
  client: Fetcher,
  params: GetMeV1AuthMeGetParams,
): Promise<GetMeV1AuthMeGetResponse> {
  const url = getMeV1AuthMeGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
