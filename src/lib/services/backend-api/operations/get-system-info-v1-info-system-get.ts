import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetSystemInfoV1InfoSystemGetParams = Pick<OperationParams<never, never, never>, 'options'>;

export type GetSystemInfoV1InfoSystemGetResponse = schemas.SystemInfo;

export function getSystemInfoV1InfoSystemGetUrlPath(params: Omit<GetSystemInfoV1InfoSystemGetParams, 'options'>) {
  return createUrlPath<never, never>('/v1/info/system', params);
}

export async function getSystemInfoV1InfoSystemGet(
  client: Fetcher,
  params: GetSystemInfoV1InfoSystemGetParams,
): Promise<GetSystemInfoV1InfoSystemGetResponse> {
  const url = getSystemInfoV1InfoSystemGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
