import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetScriptsByDomainV1ScriptByDomainDomainGetPathParams = {
  [key: string]: unknown;
  /**
   * Domain
   */
  domain: string;
};

export type GetScriptsByDomainV1ScriptByDomainDomainGetQueryParams = {
  [key: string]: unknown;
  /**
   * Skip
   */
  skip?: number;
  /**
   * Limit
   * @default 50
   * @maximum 100
   * @minimum 1
   */
  limit?: number;
};

export type GetScriptsByDomainV1ScriptByDomainDomainGetParams = Pick<
  OperationParams<
    GetScriptsByDomainV1ScriptByDomainDomainGetPathParams,
    GetScriptsByDomainV1ScriptByDomainDomainGetQueryParams,
    never
  >,
  'options' | 'path' | 'query'
>;

export type GetScriptsByDomainV1ScriptByDomainDomainGetResponse = schemas.ScriptList;

export function getScriptsByDomainV1ScriptByDomainDomainGetUrlPath(
  params: Omit<GetScriptsByDomainV1ScriptByDomainDomainGetParams, 'options'>,
) {
  return createUrlPath<
    GetScriptsByDomainV1ScriptByDomainDomainGetPathParams,
    GetScriptsByDomainV1ScriptByDomainDomainGetQueryParams
  >('/v1/script/by-domain/{domain}', params);
}

export async function getScriptsByDomainV1ScriptByDomainDomainGet(
  client: Fetcher,
  params: GetScriptsByDomainV1ScriptByDomainDomainGetParams,
): Promise<GetScriptsByDomainV1ScriptByDomainDomainGetResponse> {
  const url = getScriptsByDomainV1ScriptByDomainDomainGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
