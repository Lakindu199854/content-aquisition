import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type HealthCheckV1InfoHealthGetParams = Pick<OperationParams<never, never, never>, 'options'>;

export type HealthCheckV1InfoHealthGetResponse = schemas.HealthStatus;

export function healthCheckV1InfoHealthGetUrlPath(params: Omit<HealthCheckV1InfoHealthGetParams, 'options'>) {
  return createUrlPath<never, never>('/v1/info/health', params);
}

export async function healthCheckV1InfoHealthGet(
  client: Fetcher,
  params: HealthCheckV1InfoHealthGetParams,
): Promise<HealthCheckV1InfoHealthGetResponse> {
  const url = healthCheckV1InfoHealthGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
