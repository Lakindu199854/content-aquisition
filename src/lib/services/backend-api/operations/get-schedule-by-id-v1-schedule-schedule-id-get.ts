import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetScheduleByIdV1ScheduleScheduleIdGetPathParams = {
  [key: string]: unknown;
  /**
   * Schedule Id
   * @format uuid
   */
  schedule_id: string;
};

export type GetScheduleByIdV1ScheduleScheduleIdGetParams = Pick<
  OperationParams<GetScheduleByIdV1ScheduleScheduleIdGetPathParams, never, never>,
  'options' | 'path'
>;

export type GetScheduleByIdV1ScheduleScheduleIdGetResponse =
  | schemas.DailyScheduleWithOwnerResponse
  | schemas.WeeklyScheduleWithOwnerResponse
  | schemas.MonthlyScheduleWithOwnerResponse;

export function getScheduleByIdV1ScheduleScheduleIdGetUrlPath(
  params: Omit<GetScheduleByIdV1ScheduleScheduleIdGetParams, 'options'>,
) {
  return createUrlPath<GetScheduleByIdV1ScheduleScheduleIdGetPathParams, never>('/v1/schedule/{schedule_id}', params);
}

export async function getScheduleByIdV1ScheduleScheduleIdGet(
  client: Fetcher,
  params: GetScheduleByIdV1ScheduleScheduleIdGetParams,
): Promise<GetScheduleByIdV1ScheduleScheduleIdGetResponse> {
  const url = getScheduleByIdV1ScheduleScheduleIdGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
