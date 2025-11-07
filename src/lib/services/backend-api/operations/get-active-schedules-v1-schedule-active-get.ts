import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';
import * as schemas from './componentsschemas';

export type GetActiveSchedulesV1ScheduleActiveGetQueryParams = {
  [key: string]: unknown;
  /**
   * Include Script
   * Include script information
   * @default true
   */
  include_script?: boolean;
  /**
   * Include Owner
   * Include owner information
   */
  include_owner?: boolean;
};

export type GetActiveSchedulesV1ScheduleActiveGetParams = Pick<
  OperationParams<never, GetActiveSchedulesV1ScheduleActiveGetQueryParams, never>,
  'options' | 'query'
>;

export type GetActiveSchedulesV1ScheduleActiveGetResponse = schemas.ScheduleList;

export function getActiveSchedulesV1ScheduleActiveGetUrlPath(
  params: Omit<GetActiveSchedulesV1ScheduleActiveGetParams, 'options'>,
) {
  return createUrlPath<never, GetActiveSchedulesV1ScheduleActiveGetQueryParams>('/v1/schedule/active', params);
}

export async function getActiveSchedulesV1ScheduleActiveGet(
  client: Fetcher,
  params: GetActiveSchedulesV1ScheduleActiveGetParams,
): Promise<GetActiveSchedulesV1ScheduleActiveGetResponse> {
  const url = getActiveSchedulesV1ScheduleActiveGetUrlPath(params);

  const response = await client(url, {
    method: 'GET',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
