import type { Fetcher } from '@straw-hat/fetcher';
import { getRequestBody, getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type UpdateScriptV1ScriptScriptIdPutPathParams = {
  [key: string]: unknown;
  /**
   * Script Id
   * @format uuid
   */
  script_id: string;
};

export type UpdateScriptV1ScriptScriptIdPutBodyParams = schemas.UpdateScript;

export type UpdateScriptV1ScriptScriptIdPutParams = Pick<
  OperationParams<UpdateScriptV1ScriptScriptIdPutPathParams, never, UpdateScriptV1ScriptScriptIdPutBodyParams>,
  'options' | 'body' | 'path'
>;

export type UpdateScriptV1ScriptScriptIdPutResponse = schemas.ScriptResponse;

export function updateScriptV1ScriptScriptIdPutUrlPath(params: Omit<UpdateScriptV1ScriptScriptIdPutParams, 'options'>) {
  return createUrlPath<UpdateScriptV1ScriptScriptIdPutPathParams, never>('/v1/script/{script_id}', params);
}

export async function updateScriptV1ScriptScriptIdPut(
  client: Fetcher,
  params: UpdateScriptV1ScriptScriptIdPutParams,
): Promise<UpdateScriptV1ScriptScriptIdPutResponse> {
  const url = updateScriptV1ScriptScriptIdPutUrlPath(params);

  const response = await client(url, {
    method: 'PUT',
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
