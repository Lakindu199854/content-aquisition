import type { Fetcher } from '@straw-hat/fetcher';
import { getRequestBody, getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type CreateDailyScheduleV1ScheduleDailyPostBodyParams = schemas.CreateDailySchedule;

export type CreateDailyScheduleV1ScheduleDailyPostParams = Pick<
  OperationParams<never, never, CreateDailyScheduleV1ScheduleDailyPostBodyParams>,
  'options' | 'body'
>;

export type CreateDailyScheduleV1ScheduleDailyPostResponse = schemas.DailyScheduleResponse;

export function createDailyScheduleV1ScheduleDailyPostUrlPath(
  params: Omit<CreateDailyScheduleV1ScheduleDailyPostParams, 'options'>,
) {
  return createUrlPath<never, never>('/v1/schedule/daily', params);
}

export async function createDailyScheduleV1ScheduleDailyPost(
  client: Fetcher,
  params: CreateDailyScheduleV1ScheduleDailyPostParams,
): Promise<CreateDailyScheduleV1ScheduleDailyPostResponse> {
  const url = createDailyScheduleV1ScheduleDailyPostUrlPath(params);

  const response = await client(url, {
    method: 'POST',
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
