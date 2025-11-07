import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type ActivateScriptV1ScriptScriptIdActivatePostPathParams = {
  [key: string]: unknown;
  /**
   * Script Id
   * @format uuid
   */
  script_id: string;
};

export type ActivateScriptV1ScriptScriptIdActivatePostParams = Pick<
  OperationParams<ActivateScriptV1ScriptScriptIdActivatePostPathParams, never, never>,
  'options' | 'path'
>;

export type ActivateScriptV1ScriptScriptIdActivatePostResponse = schemas.ScriptResponse;

export function activateScriptV1ScriptScriptIdActivatePostUrlPath(
  params: Omit<ActivateScriptV1ScriptScriptIdActivatePostParams, 'options'>,
) {
  return createUrlPath<ActivateScriptV1ScriptScriptIdActivatePostPathParams, never>(
    '/v1/script/{script_id}/activate',
    params,
  );
}

export async function activateScriptV1ScriptScriptIdActivatePost(
  client: Fetcher,
  params: ActivateScriptV1ScriptScriptIdActivatePostParams,
): Promise<ActivateScriptV1ScriptScriptIdActivatePostResponse> {
  const url = activateScriptV1ScriptScriptIdActivatePostUrlPath(params);

  const response = await client(url, {
    method: 'POST',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
