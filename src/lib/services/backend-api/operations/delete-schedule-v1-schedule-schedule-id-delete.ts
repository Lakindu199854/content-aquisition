import type { Fetcher } from '@straw-hat/fetcher';
import { getResponseBody } from '@straw-hat/fetcher';
import { createUrlPath, OperationParams } from '@straw-hat/fetcher/openapi';

export type DeleteScheduleV1ScheduleScheduleIdDeletePathParams = {
  [key: string]: unknown;
  /**
   * Schedule Id
   * @format uuid
   */
  schedule_id: string;
};

export type DeleteScheduleV1ScheduleScheduleIdDeleteParams = Pick<
  OperationParams<DeleteScheduleV1ScheduleScheduleIdDeletePathParams, never, never>,
  'options' | 'path'
>;

export type DeleteScheduleV1ScheduleScheduleIdDeleteResponse = unknown;

export function deleteScheduleV1ScheduleScheduleIdDeleteUrlPath(
  params: Omit<DeleteScheduleV1ScheduleScheduleIdDeleteParams, 'options'>,
) {
  return createUrlPath<DeleteScheduleV1ScheduleScheduleIdDeletePathParams, never>('/v1/schedule/{schedule_id}', params);
}

export async function deleteScheduleV1ScheduleScheduleIdDelete(
  client: Fetcher,
  params: DeleteScheduleV1ScheduleScheduleIdDeleteParams,
): Promise<DeleteScheduleV1ScheduleScheduleIdDeleteResponse> {
  const url = deleteScheduleV1ScheduleScheduleIdDeleteUrlPath(params);

  const response = await client(url, {
    method: 'DELETE',

    signal: params.options?.signal,
  });

  return getResponseBody(response);
}
