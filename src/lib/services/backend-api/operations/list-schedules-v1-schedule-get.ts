import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type ListSchedulesV1ScheduleGetQueryParams = {
  [key: string]: unknown;
  /**
   * Skip
   * Number of schedules to skip
   */
  skip?: number;
  /**
   * Limit
   * Maximum number of schedules to return
   * @default 50
   * @maximum 100
   * @minimum 1
   */
  limit?: number;

  script_id?: string | null;

  status?: schemas.ScheduleStatusEnum | null;

  recurrence?: string | null;
  /**
   * Include Script
   * Include script information
   */
  include_script?: boolean;
  /**
   * Include Owner
   * Include owner information
   */
  include_owner?: boolean;
};

export type ListSchedulesV1ScheduleGetParams = Pick<
  OperationParams<never, ListSchedulesV1ScheduleGetQueryParams, never>,
  'options' | 'query'
>;

export type ListSchedulesV1ScheduleGetResponse = schemas.ScheduleList;

export function listSchedulesV1ScheduleGetUrlPath(params: Omit<ListSchedulesV1ScheduleGetParams, 'options'>) {
  return createUrlPath<never, ListSchedulesV1ScheduleGetQueryParams>('/v1/schedule/', params);
}

export async function listSchedulesV1ScheduleGet(
  client: Fetcher,
  params: ListSchedulesV1ScheduleGetParams,
): Promise<ListSchedulesV1ScheduleGetResponse> {
  const url = listSchedulesV1ScheduleGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
