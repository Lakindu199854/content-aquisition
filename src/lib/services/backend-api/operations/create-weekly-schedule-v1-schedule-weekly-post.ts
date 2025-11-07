import type { Fetcher } from '@straw-hat/fetcher';
import { getRequestBody, getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type CreateWeeklyScheduleV1ScheduleWeeklyPostBodyParams = schemas.CreateWeeklySchedule;

export type CreateWeeklyScheduleV1ScheduleWeeklyPostParams = Pick<
  OperationParams<never, never, CreateWeeklyScheduleV1ScheduleWeeklyPostBodyParams>,
  'options' | 'body'
>;

export type CreateWeeklyScheduleV1ScheduleWeeklyPostResponse = schemas.WeeklyScheduleResponse;

export function createWeeklyScheduleV1ScheduleWeeklyPostUrlPath(
  params: Omit<CreateWeeklyScheduleV1ScheduleWeeklyPostParams, 'options'>,
) {
  return createUrlPath<never, never>('/v1/schedule/weekly', params);
}

export async function createWeeklyScheduleV1ScheduleWeeklyPost(
  client: Fetcher,
  params: CreateWeeklyScheduleV1ScheduleWeeklyPostParams,
): Promise<CreateWeeklyScheduleV1ScheduleWeeklyPostResponse> {
  const url = createWeeklyScheduleV1ScheduleWeeklyPostUrlPath(params);

  const response = await client(url, {
    method: 'POST',
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
