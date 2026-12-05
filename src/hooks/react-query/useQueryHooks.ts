import { appToast } from "@/utils/toast";
import {
  MutationFunction,
  MutationKey,
  QueryFunction,
  QueryKey,
  useMutation,
  useMutationState,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

// Reusable Query Hook Options
type UseQueryDataOptions = {
  enabled?: boolean;
  disableRefetch?: boolean;
  refetchOnMount?: boolean | "always";
  staleTime?: number;
  keepPreviousData?: boolean;
};

/**
 * Reusable Query Hook wrapper
 * @param queryKey Unique key for the query
 * @param queryFn Async function that fetches data
 * @param options Query options
 */
export const useQueryData = <T>(
  queryKey: QueryKey,
  queryFn: QueryFunction<T>,
  options?: UseQueryDataOptions,
) => {
  const {
    enabled = true,
    disableRefetch = false,
    refetchOnMount = false,
    staleTime,
    keepPreviousData = false,
  } = options ?? {};

  const { data, isPending, isFetched, refetch, isFetching, isError } =
    useQuery<T>({
      queryKey,
      queryFn,
      enabled,
      refetchOnWindowFocus: !disableRefetch,
      refetchOnMount,
      ...(staleTime !== undefined && { staleTime }),
      placeholderData: keepPreviousData
        ? (previousData) => previousData
        : undefined,
    });

  return {
    data,
    isPending,
    isFetched,
    refetch,
    isFetching,
    isError,
  };
};

/**
 * Reusable Mutation Hook wrapper
 * @param mutationKey Unique key for the mutation
 * @param mutationFn Async function that performs the write/update action
 * @param queryKeys Array of query keys to invalidate on successful mutation
 * @param onSuccess Callback for success
 * @param onError Callback for error
 * @param setHaveError Callback to set error state flag
 */
export const useMutationData = (
  mutationKey: MutationKey,
  mutationFn: MutationFunction<any, any>,
  queryKeys?: (MutationKey | string)[],
  onSuccess?: (data: any) => void,
  onError?: (data: any) => void,
  setHaveError?: (value: boolean) => void,
) => {
  const client = useQueryClient();

  const { mutate, isPending, data, status, mutateAsync } = useMutation({
    mutationKey,
    mutationFn,
    onSuccess(data) {
      if (onSuccess) onSuccess(data); // Reset form only if success

      if (
        data?.status !== 200 &&
        data?.status !== 201 &&
        data?.status !== 304
      ) {
        if (setHaveError) setHaveError(true);
      } else {
        if (setHaveError) setHaveError(false);
      }

      if (
        data?.status === 200 ||
        data?.status === 201 ||
        data?.status === 304 ||
        data?.status === 204
      ) {
        return appToast.success({
          title: "Success",
          description: data?.message || "Operation successful",
        });
      } else if (data?.status === 800) {
        return appToast.warning({
          title: "Warning",
          description: data?.message || "Warning received",
        });
      }
    },
    onError(error: any) {
      if (onError) onError(error);
      console.error("❌ Mutation error:", error);
      appToast.error({
        title: "Error",
        description: error.message || "Something Went Wrong!",
      });
    },
    onSettled: async () => {
      if (queryKeys?.length) {
        for (const key of queryKeys) {
          await client.invalidateQueries({
            queryKey: Array.isArray(key) ? key : [key],
            // refetchType: 'active',
          });
        }
      }
    },
  });

  return { mutate, isPending, data, status, mutateAsync };
};

/**
 * Reusable Mutation State tracker
 * @param mutationKey Key of the mutation to track
 */
export const useMutationDataState = (mutationKey: MutationKey) => {
  const data = useMutationState({
    filters: { mutationKey },
    select: (mutation) => {
      return {
        variables: mutation.state.variables as any,
        status: mutation.state.status,
      };
    },
  });

  const latestVariables = data[data.length - 1];
  return { latestVariables };
};
