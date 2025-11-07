import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetScriptByIdV1ScriptScriptIdGetPathParams = {
  [key: string]: unknown;
  /**
   * Script Id
   * @format uuid
   */
  script_id: string;
};

export type GetScriptByIdV1ScriptScriptIdGetParams = Pick<
  OperationParams<GetScriptByIdV1ScriptScriptIdGetPathParams, never, never>,
  'options' | 'path'
>;

export type GetScriptByIdV1ScriptScriptIdGetResponse = schemas.ScriptWithOwnerResponse;

export function getScriptByIdV1ScriptScriptIdGetUrlPath(
  params: Omit<GetScriptByIdV1ScriptScriptIdGetParams, 'options'>,
) {
  return createUrlPath<GetScriptByIdV1ScriptScriptIdGetPathParams, never>('/v1/script/{script_id}', params);
}

export async function getScriptByIdV1ScriptScriptIdGet(
  client: Fetcher,
  params: GetScriptByIdV1ScriptScriptIdGetParams,
): Promise<GetScriptByIdV1ScriptScriptIdGetResponse> {
  const url = getScriptByIdV1ScriptScriptIdGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
