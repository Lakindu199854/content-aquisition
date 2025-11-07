import type { Fetcher } from '@straw-hat/fetcher';
import { getRequestBody, getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type CreateScriptScheduleApiV1ScriptStorePostBodyParams = schemas.CreateScriptSchedule;

export type CreateScriptScheduleApiV1ScriptStorePostParams = Pick<
  OperationParams<never, never, CreateScriptScheduleApiV1ScriptStorePostBodyParams>,
  'options' | 'body'
>;

export type CreateScriptScheduleApiV1ScriptStorePostResponse = schemas.ScriptScheduleResponse;

export function createScriptScheduleApiV1ScriptStorePostUrlPath(
  params: Omit<CreateScriptScheduleApiV1ScriptStorePostParams, 'options'>,
) {
  return createUrlPath<never, never>('/api/v1/script/store', params);
}

export async function createScriptScheduleApiV1ScriptStorePost(
  client: Fetcher,
  params: CreateScriptScheduleApiV1ScriptStorePostParams,
): Promise<CreateScriptScheduleApiV1ScriptStorePostResponse> {
  const url = createScriptScheduleApiV1ScriptStorePostUrlPath(params);

  const response = await client(url, {
    method: 'POST',
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
