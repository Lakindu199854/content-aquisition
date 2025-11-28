import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  AuthRefreshExpiredAccessTokenResponse,
  AuthRefreshExpiredAccessTokenParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { authRefreshExpiredAccessToken } from "../operations";

export type UseAuthRefreshExpiredAccessTokenVariables = Omit<
  AuthRefreshExpiredAccessTokenParams,
  "options"
>;

export type UseAuthRefreshExpiredAccessTokenArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      AuthRefreshExpiredAccessTokenResponse,
      TError,
      UseAuthRefreshExpiredAccessTokenVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["authRefreshExpiredAccessToken"] as const;

export function useAuthRefreshExpiredAccessToken<TError = unknown>(
  client: Fetcher,
  args: UseAuthRefreshExpiredAccessTokenArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    AuthRefreshExpiredAccessTokenResponse,
    TError,
    UseAuthRefreshExpiredAccessTokenVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: authRefreshExpiredAccessToken,
  });
}
