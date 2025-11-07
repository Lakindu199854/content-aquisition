import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type StopScheduleV1ScheduleScheduleIdStopPostPathParams = {
  [key: string]: unknown;
  /**
   * Schedule Id
   * @format uuid
   */
  schedule_id: string;
};

export type StopScheduleV1ScheduleScheduleIdStopPostParams = Pick<
  OperationParams<StopScheduleV1ScheduleScheduleIdStopPostPathParams, never, never>,
  'options' | 'path'
>;

export type StopScheduleV1ScheduleScheduleIdStopPostResponse =
  | schemas.DailyScheduleResponse
  | schemas.WeeklyScheduleResponse
  | schemas.MonthlyScheduleResponse;

export function stopScheduleV1ScheduleScheduleIdStopPostUrlPath(
  params: Omit<StopScheduleV1ScheduleScheduleIdStopPostParams, 'options'>,
) {
  return createUrlPath<StopScheduleV1ScheduleScheduleIdStopPostPathParams, never>(
    '/v1/schedule/{schedule_id}/stop',
    params,
  );
}

export async function stopScheduleV1ScheduleScheduleIdStopPost(
  client: Fetcher,
  params: StopScheduleV1ScheduleScheduleIdStopPostParams,
): Promise<StopScheduleV1ScheduleScheduleIdStopPostResponse> {
  const url = stopScheduleV1ScheduleScheduleIdStopPostUrlPath(params);

  const response = await client(url, {
    method: 'POST',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
