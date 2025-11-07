import type { Fetcher } from '@straw-hat/fetcher';
import { getRequestBody, getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type UpdateScheduleV1ScheduleScheduleIdPutPathParams = {
  [key: string]: unknown;
  /**
   * Schedule Id
   * @format uuid
   */
  schedule_id: string;
};

export type UpdateScheduleV1ScheduleScheduleIdPutBodyParams = schemas.UpdateSchedule;

export type UpdateScheduleV1ScheduleScheduleIdPutParams = Pick<
  OperationParams<
    UpdateScheduleV1ScheduleScheduleIdPutPathParams,
    never,
    UpdateScheduleV1ScheduleScheduleIdPutBodyParams
  >,
  'options' | 'body' | 'path'
>;

export type UpdateScheduleV1ScheduleScheduleIdPutResponse =
  | schemas.DailyScheduleResponse
  | schemas.WeeklyScheduleResponse
  | schemas.MonthlyScheduleResponse;

export function updateScheduleV1ScheduleScheduleIdPutUrlPath(
  params: Omit<UpdateScheduleV1ScheduleScheduleIdPutParams, 'options'>,
) {
  return createUrlPath<UpdateScheduleV1ScheduleScheduleIdPutPathParams, never>('/v1/schedule/{schedule_id}', params);
}

export async function updateScheduleV1ScheduleScheduleIdPut(
  client: Fetcher,
  params: UpdateScheduleV1ScheduleScheduleIdPutParams,
): Promise<UpdateScheduleV1ScheduleScheduleIdPutResponse> {
  const url = updateScheduleV1ScheduleScheduleIdPutUrlPath(params);

  const response = await client(url, {
    method: 'PUT',
    body: getRequestBody(params.body),
    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
