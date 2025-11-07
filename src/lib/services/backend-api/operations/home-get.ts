import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';

export type HomeGetParams = Pick<OperationParams<never, never, never>, 'options'>;

export type HomeGetResponse = unknown;

export function homeGetUrlPath(params: Omit<HomeGetParams, 'options'>) {
  return createUrlPath<never, never>('/', params);
}

export async function homeGet(client: Fetcher, params: HomeGetParams): Promise<HomeGetResponse> {
  const url = homeGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
