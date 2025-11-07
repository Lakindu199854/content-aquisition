import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetBootStatusV1BootGetParams = Pick<OperationParams<never, never, never>, 'options'>;

export type GetBootStatusV1BootGetResponse = schemas.BootResponse;

export function getBootStatusV1BootGetUrlPath(params: Omit<GetBootStatusV1BootGetParams, 'options'>) {
  return createUrlPath<never, never>('/v1/boot/', params);
}

export async function getBootStatusV1BootGet(
  client: Fetcher,
  params: GetBootStatusV1BootGetParams,
): Promise<GetBootStatusV1BootGetResponse> {
  const url = getBootStatusV1BootGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
