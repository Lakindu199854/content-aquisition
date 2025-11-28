import type { UseMutationOptions } from "@tanstack/react-query";
import type { Fetcher } from "@straw-hat/fetcher";
import type {
  UserImportUserFromExternalSystemToLocalDatabaseResponse,
  UserImportUserFromExternalSystemToLocalDatabaseParams,
} from "../operations";
import { useFetcherMutation } from "@straw-hat/react-query-fetcher";
import { userImportUserFromExternalSystemToLocalDatabase } from "../operations";

export type UseUserImportUserFromExternalSystemToLocalDatabaseVariables = Omit<
  UserImportUserFromExternalSystemToLocalDatabaseParams,
  "options"
>;

export type UseUserImportUserFromExternalSystemToLocalDatabaseArgs<
  TError = unknown,
> = {
  options?: Omit<
    UseMutationOptions<
      UserImportUserFromExternalSystemToLocalDatabaseResponse,
      TError,
      UseUserImportUserFromExternalSystemToLocalDatabaseVariables
    >,
    "mutationKey"
  >;
};

const MUTATION_KEY = [
  "userImportUserFromExternalSystemToLocalDatabase",
] as const;

export function useUserImportUserFromExternalSystemToLocalDatabase<
  TError = unknown,
>(
  client: Fetcher,
  args: UseUserImportUserFromExternalSystemToLocalDatabaseArgs<TError>,
) {
  const options = args.options ?? {};
  return useFetcherMutation<
    UserImportUserFromExternalSystemToLocalDatabaseResponse,
    TError,
    UseUserImportUserFromExternalSystemToLocalDatabaseVariables
  >(client, {
    options: {
      ...options,
      mutationKey: MUTATION_KEY,
    },
    endpoint: userImportUserFromExternalSystemToLocalDatabase,
  });
}
