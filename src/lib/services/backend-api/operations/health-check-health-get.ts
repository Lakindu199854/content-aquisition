import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';

export type HealthCheckHealthGetParams = Pick<OperationParams<never, never, never>, 'options'>;

export type HealthCheckHealthGetResponse = unknown;

export function healthCheckHealthGetUrlPath(params: Omit<HealthCheckHealthGetParams, 'options'>) {
  return createUrlPath<never, never>('/health', params);
}

export async function healthCheckHealthGet(
  client: Fetcher,
  params: HealthCheckHealthGetParams,
): Promise<HealthCheckHealthGetResponse> {
  const url = healthCheckHealthGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
