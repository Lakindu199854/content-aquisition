import type { Fetcher } from '@straw-hat/fetcher';
import { getRequestBody, getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type CreateProjectApiV1ProjectsPostBodyParams = schemas.CreateProject;

export type CreateProjectApiV1ProjectsPostParams = Pick<
  OperationParams<never, never, CreateProjectApiV1ProjectsPostBodyParams>,
  'options' | 'body'
>;

export type CreateProjectApiV1ProjectsPostResponse = schemas.ProjectResponse;

export function createProjectApiV1ProjectsPostUrlPath(params: Omit<CreateProjectApiV1ProjectsPostParams, 'options'>) {
  return createUrlPath<never, never>('/api/v1/projects', params);
}

export async function createProjectApiV1ProjectsPost(
  client: Fetcher,
  params: CreateProjectApiV1ProjectsPostParams,
): Promise<CreateProjectApiV1ProjectsPostResponse> {
  const url = createProjectApiV1ProjectsPostUrlPath(params);

  const response = await client(url, {
    method: 'POST',
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
