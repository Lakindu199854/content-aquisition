import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetCurrentUserV1UserMeGetParams = Pick<OperationParams<never, never, never>, 'options'>;

export type GetCurrentUserV1UserMeGetResponse = schemas.UserResponse;

export function getCurrentUserV1UserMeGetUrlPath(params: Omit<GetCurrentUserV1UserMeGetParams, 'options'>) {
  return createUrlPath<never, never>('/v1/user/me', params);
}

export async function getCurrentUserV1UserMeGet(
  client: Fetcher,
  params: GetCurrentUserV1UserMeGetParams,
): Promise<GetCurrentUserV1UserMeGetResponse> {
  const url = getCurrentUserV1UserMeGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
