import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type ListProjectsApiV1ProjectsGetQueryParams = {
  [key: string]: unknown;
  /**
   * Skip
   * Number of projects to skip
   */
  skip?: number;
  /**
   * Limit
   * Maximum number of projects to return
   * @default 50
   * @maximum 100
   * @minimum 1
   */
  limit?: number;

  is_active?: boolean | null;
};

export type ListProjectsApiV1ProjectsGetParams = Pick<
  OperationParams<never, ListProjectsApiV1ProjectsGetQueryParams, never>,
  'options' | 'query'
>;

export type ListProjectsApiV1ProjectsGetResponse = schemas.ProjectList;

export function listProjectsApiV1ProjectsGetUrlPath(params: Omit<ListProjectsApiV1ProjectsGetParams, 'options'>) {
  return createUrlPath<never, ListProjectsApiV1ProjectsGetQueryParams>('/api/v1/projects', params);
}

export async function listProjectsApiV1ProjectsGet(
  client: Fetcher,
  params: ListProjectsApiV1ProjectsGetParams,
): Promise<ListProjectsApiV1ProjectsGetResponse> {
  const url = listProjectsApiV1ProjectsGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
