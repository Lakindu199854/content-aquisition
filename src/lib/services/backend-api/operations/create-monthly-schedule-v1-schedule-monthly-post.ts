import type { Fetcher } from '@straw-hat/fetcher';
import { getRequestBody, getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type CreateMonthlyScheduleV1ScheduleMonthlyPostBodyParams = schemas.CreateMonthlySchedule;

export type CreateMonthlyScheduleV1ScheduleMonthlyPostParams = Pick<
  OperationParams<never, never, CreateMonthlyScheduleV1ScheduleMonthlyPostBodyParams>,
  'options' | 'body'
>;

export type CreateMonthlyScheduleV1ScheduleMonthlyPostResponse = schemas.MonthlyScheduleResponse;

export function createMonthlyScheduleV1ScheduleMonthlyPostUrlPath(
  params: Omit<CreateMonthlyScheduleV1ScheduleMonthlyPostParams, 'options'>,
) {
  return createUrlPath<never, never>('/v1/schedule/monthly', params);
}

export async function createMonthlyScheduleV1ScheduleMonthlyPost(
  client: Fetcher,
  params: CreateMonthlyScheduleV1ScheduleMonthlyPostParams,
): Promise<CreateMonthlyScheduleV1ScheduleMonthlyPostResponse> {
  const url = createMonthlyScheduleV1ScheduleMonthlyPostUrlPath(params);

  const response = await client(url, {
    method: 'POST',
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
