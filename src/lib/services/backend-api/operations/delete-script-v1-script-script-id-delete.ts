import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';

export type DeleteScriptV1ScriptScriptIdDeletePathParams = {
  [key: string]: unknown;
  /**
   * Script Id
   * @format uuid
   */
  script_id: string;
};

export type DeleteScriptV1ScriptScriptIdDeleteParams = Pick<
  OperationParams<DeleteScriptV1ScriptScriptIdDeletePathParams, never, never>,
  'options' | 'path'
>;

export type DeleteScriptV1ScriptScriptIdDeleteResponse = unknown;

export function deleteScriptV1ScriptScriptIdDeleteUrlPath(
  params: Omit<DeleteScriptV1ScriptScriptIdDeleteParams, 'options'>,
) {
  return createUrlPath<DeleteScriptV1ScriptScriptIdDeletePathParams, never>('/v1/script/{script_id}', params);
}

export async function deleteScriptV1ScriptScriptIdDelete(
  client: Fetcher,
  params: DeleteScriptV1ScriptScriptIdDeleteParams,
): Promise<DeleteScriptV1ScriptScriptIdDeleteResponse> {
  const url = deleteScriptV1ScriptScriptIdDeleteUrlPath(params);

  const response = await client(url, {
    method: 'DELETE',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
