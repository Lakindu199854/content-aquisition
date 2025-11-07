import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetApiInfoV1InfoGetParams = Pick<OperationParams<never, never, never>, 'options'>;

export type GetApiInfoV1InfoGetResponse = schemas.ApiInfo;

export function getApiInfoV1InfoGetUrlPath(params: Omit<GetApiInfoV1InfoGetParams, 'options'>) {
  return createUrlPath<never, never>('/v1/info/', params);
}

export async function getApiInfoV1InfoGet(
  client: Fetcher,
  params: GetApiInfoV1InfoGetParams,
): Promise<GetApiInfoV1InfoGetResponse> {
  const url = getApiInfoV1InfoGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
