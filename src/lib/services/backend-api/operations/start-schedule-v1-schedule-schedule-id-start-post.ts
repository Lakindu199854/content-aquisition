import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type StartScheduleV1ScheduleScheduleIdStartPostPathParams = {
  [key: string]: unknown;
  /**
   * Schedule Id
   * @format uuid
   */
  schedule_id: string;
};

export type StartScheduleV1ScheduleScheduleIdStartPostParams = Pick<
  OperationParams<StartScheduleV1ScheduleScheduleIdStartPostPathParams, never, never>,
  'options' | 'path'
>;

export type StartScheduleV1ScheduleScheduleIdStartPostResponse =
  | schemas.DailyScheduleResponse
  | schemas.WeeklyScheduleResponse
  | schemas.MonthlyScheduleResponse;

export function startScheduleV1ScheduleScheduleIdStartPostUrlPath(
  params: Omit<StartScheduleV1ScheduleScheduleIdStartPostParams, 'options'>,
) {
  return createUrlPath<StartScheduleV1ScheduleScheduleIdStartPostPathParams, never>(
    '/v1/schedule/{schedule_id}/start',
    params,
  );
}

export async function startScheduleV1ScheduleScheduleIdStartPost(
  client: Fetcher,
  params: StartScheduleV1ScheduleScheduleIdStartPostParams,
): Promise<StartScheduleV1ScheduleScheduleIdStartPostResponse> {
  const url = startScheduleV1ScheduleScheduleIdStartPostUrlPath(params);

  const response = await client(url, {
    method: 'POST',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
