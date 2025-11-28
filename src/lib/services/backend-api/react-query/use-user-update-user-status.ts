import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  UserUpdateUserStatusResponse,
  UserUpdateUserStatusParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { userUpdateUserStatus } from "../operations";

export type UseUserUpdateUserStatusVariables = Omit<
  UserUpdateUserStatusParams,
  "options"
>;

export type UseUserUpdateUserStatusArgs<TError = unknown> = {
  options?: Omit<
    UseMutationOptions<
      UserUpdateUserStatusResponse,
      TError,
      UseUserUpdateUserStatusVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = ["userUpdateUserStatus"] as const;

export function useUserUpdateUserStatus<TError = unknown>(
  client: Fetcher,
  args: UseUserUpdateUserStatusArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    UserUpdateUserStatusResponse,
    TError,
    UseUserUpdateUserStatusVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: userUpdateUserStatus,
  });
}
