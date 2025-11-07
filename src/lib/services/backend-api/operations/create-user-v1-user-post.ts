import type { Fetcher } from '@straw-hat/fetcher';
import { getRequestBody, getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type CreateUserV1UserPostBodyParams = schemas.CreateUser;

export type CreateUserV1UserPostParams = Pick<
  OperationParams<never, never, CreateUserV1UserPostBodyParams>,
  'options' | 'body'
>;

export type CreateUserV1UserPostResponse = schemas.UserResponse;

export function createUserV1UserPostUrlPath(params: Omit<CreateUserV1UserPostParams, 'options'>) {
  return createUrlPath<never, never>('/v1/user/', params);
}

export async function createUserV1UserPost(
  client: Fetcher,
  params: CreateUserV1UserPostParams,
): Promise<CreateUserV1UserPostResponse> {
  const url = createUserV1UserPostUrlPath(params);

  const response = await client(url, {
    method: 'POST',
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
