import type { Fetcher } from '@straw-hat/fetcher';
import { getRequestBody, getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type CreateScriptV1ScriptPostBodyParams = schemas.CreateScript;

export type CreateScriptV1ScriptPostParams = Pick<
  OperationParams<never, never, CreateScriptV1ScriptPostBodyParams>,
  'options' | 'body'
>;

export type CreateScriptV1ScriptPostResponse = schemas.ScriptResponse;

export function createScriptV1ScriptPostUrlPath(params: Omit<CreateScriptV1ScriptPostParams, 'options'>) {
  return createUrlPath<never, never>('/v1/script/', params);
}

export async function createScriptV1ScriptPost(
  client: Fetcher,
  params: CreateScriptV1ScriptPostParams,
): Promise<CreateScriptV1ScriptPostResponse> {
  const url = createScriptV1ScriptPostUrlPath(params);

  const response = await client(url, {
    method: 'POST',
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
