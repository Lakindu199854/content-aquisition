import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetScriptsByCategoryV1ScriptByCategoryCategoryGetPathParams = {
  [key: string]: unknown;
  /**
   * Category
   */
  category: string;
};

export type GetScriptsByCategoryV1ScriptByCategoryCategoryGetQueryParams = {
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

export type GetScriptsByCategoryV1ScriptByCategoryCategoryGetParams = Pick<
  OperationParams<
    GetScriptsByCategoryV1ScriptByCategoryCategoryGetPathParams,
    GetScriptsByCategoryV1ScriptByCategoryCategoryGetQueryParams,
    never
  >,
  'options' | 'path' | 'query'
>;

export type GetScriptsByCategoryV1ScriptByCategoryCategoryGetResponse = schemas.ScriptList;

export function getScriptsByCategoryV1ScriptByCategoryCategoryGetUrlPath(
  params: Omit<GetScriptsByCategoryV1ScriptByCategoryCategoryGetParams, 'options'>,
) {
  return createUrlPath<
    GetScriptsByCategoryV1ScriptByCategoryCategoryGetPathParams,
    GetScriptsByCategoryV1ScriptByCategoryCategoryGetQueryParams
  >('/v1/script/by-category/{category}', params);
}

export async function getScriptsByCategoryV1ScriptByCategoryCategoryGet(
  client: Fetcher,
  params: GetScriptsByCategoryV1ScriptByCategoryCategoryGetParams,
): Promise<GetScriptsByCategoryV1ScriptByCategoryCategoryGetResponse> {
  const url = getScriptsByCategoryV1ScriptByCategoryCategoryGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
