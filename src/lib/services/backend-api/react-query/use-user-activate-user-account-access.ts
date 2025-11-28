import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  UserActivateUserAccountAccessResponse,
  UserActivateUserAccountAccessParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { userActivateUserAccountAccess } from "../operations";

export type UseUserActivateUserAccountAccessVariables = Omit<
  UserActivateUserAccountAccessParams,
  "options"
>;

export type UseUserActivateUserAccountAccessArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      UserActivateUserAccountAccessResponse,
      TError,
      UseUserActivateUserAccountAccessVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["userActivateUserAccountAccess"] as const;

export function useUserActivateUserAccountAccess<TError = unknown>(
  client: Fetcher,
  args: UseUserActivateUserAccountAccessArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    UserActivateUserAccountAccessResponse,
    TError,
    UseUserActivateUserAccountAccessVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: userActivateUserAccountAccess,
  });
}
