import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type DeactivateScriptV1ScriptScriptIdDeactivatePostPathParams = {
  [key: string]: unknown;
  /**
   * Script Id
   * @format uuid
   */
  script_id: string;
};

export type DeactivateScriptV1ScriptScriptIdDeactivatePostParams = Pick<
  OperationParams<DeactivateScriptV1ScriptScriptIdDeactivatePostPathParams, never, never>,
  'options' | 'path'
>;

export type DeactivateScriptV1ScriptScriptIdDeactivatePostResponse = schemas.ScriptResponse;

export function deactivateScriptV1ScriptScriptIdDeactivatePostUrlPath(
  params: Omit<DeactivateScriptV1ScriptScriptIdDeactivatePostParams, 'options'>,
) {
  return createUrlPath<DeactivateScriptV1ScriptScriptIdDeactivatePostPathParams, never>(
    '/v1/script/{script_id}/deactivate',
    params,
  );
}

export async function deactivateScriptV1ScriptScriptIdDeactivatePost(
  client: Fetcher,
  params: DeactivateScriptV1ScriptScriptIdDeactivatePostParams,
): Promise<DeactivateScriptV1ScriptScriptIdDeactivatePostResponse> {
  const url = deactivateScriptV1ScriptScriptIdDeactivatePostUrlPath(params);

  const response = await client(url, {
    method: 'POST',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
