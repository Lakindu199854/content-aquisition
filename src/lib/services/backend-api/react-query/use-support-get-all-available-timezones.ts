import type { Fetcher } from "@straw-hat/fetcher";
import type { UseFetcherQueryArgs } from "@straw-hat/react-query-fetcher";
import type {
  SupportGetAllAvailableTimezonesResponse,
  SupportGetAllAvailableTimezonesParams,
} from "../operations";
import {
  createQueryKey,
  useFetcherQuery,
} from "@straw-hat/react-query-fetcher";
import { supportGetAllAvailableTimezones } from "../operations";

export type UseSupportGetAllAvailableTimezonesParams = Omit<
  SupportGetAllAvailableTimezonesParams,
  "options"
>;

export type UseSupportGetAllAvailableTimezonesArgs<TData, TError> = Omit<
  UseFetcherQueryArgs<
    SupportGetAllAvailableTimezonesResponse,
    TError,
    TData,
    UseSupportGetAllAvailableTimezonesParams
  >,
  "queryKey" | "endpoint"
>;

const QUERY_KEY = ["supportGetAllAvailableTimezones"] as const;

export function useSupportGetAllAvailableTimezonesQueryKey(
  params?: UseSupportGetAllAvailableTimezonesParams,
) {
  return createQueryKey(QUERY_KEY, params);
}

export function useSupportGetAllAvailableTimezones<
  TData = SupportGetAllAvailableTimezonesResponse,
  TError = unknown,
>(
  client: Fetcher,
  args: UseSupportGetAllAvailableTimezonesArgs<TData, TError>,
) {
  return useFetcherQuery<
    SupportGetAllAvailableTimezonesResponse,
    TError,
    TData,
    UseSupportGetAllAvailableTimezonesParams
  >(client, {
    ...args,
    queryKey: QUERY_KEY,
    endpoint: supportGetAllAvailableTimezones,
  });
}
