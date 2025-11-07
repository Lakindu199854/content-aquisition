import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type ListScriptsV1ScriptGetQueryParams = {
  [key: string]: unknown;
  /**
   * Skip
   * Number of scripts to skip
   */
  skip?: number;
  /**
   * Limit
   * Maximum number of scripts to return
   * @default 50
   * @maximum 100
   * @minimum 1
   */
  limit?: number;

  status?: schemas.ScriptStatusEnum | null;

  is_scheduled?: boolean | null;

  category?: string | null;
  /**
   * Include Owner
   * Include owner information
   */
  include_owner?: boolean;
};

export type ListScriptsV1ScriptGetParams = Pick<
  OperationParams<never, ListScriptsV1ScriptGetQueryParams, never>,
  'options' | 'query'
>;

export type ListScriptsV1ScriptGetResponse = schemas.ScriptList;

export function listScriptsV1ScriptGetUrlPath(params: Omit<ListScriptsV1ScriptGetParams, 'options'>) {
  return createUrlPath<never, ListScriptsV1ScriptGetQueryParams>('/v1/script/', params);
}

export async function listScriptsV1ScriptGet(
  client: Fetcher,
  params: ListScriptsV1ScriptGetParams,
): Promise<ListScriptsV1ScriptGetResponse> {
  const url = listScriptsV1ScriptGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
