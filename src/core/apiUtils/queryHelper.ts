import {
  useQuery,
  useMutation,
  QueryClient,
  type UseQueryOptions,
  type UseMutationOptions,
  type QueryKey,
} from '@tanstack/vue-query'
import axios, { type AxiosError, type AxiosRequestConfig } from 'axios'
import axiosInstance from '@/core/apiUtils/axios'

type TMutaionMethod = 'POST' | 'PUT' | 'PATCH' | 'DELETE'

type TApiError = {
  message: string
  status?: number
  code?: string
  errors?: Record<string, string[]>
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      throwOnError: false,
    },
    mutations: {
      retry: false,
      throwOnError: false,
    },
  },
})

/**
 * Transform Axios error to ApiError
 */
export function handleApiError(error: unknown): TApiError {
  if (axios.isAxiosError(error)) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const axiosError = error as AxiosError<any>
    return {
      message: axiosError.response?.data?.message || axiosError.message || 'An error occurred',
      status: axiosError.response?.status,
      code: axiosError.code,
      errors: axiosError.response?.data?.errors,
    }
  }

  if (error instanceof Error) {
    return {
      message: error.message,
    }
  }

  return {
    message: 'An unknown error occurred',
  }
}

/**
 * Generic GET request composable using TanStack Query
 */
export function useFetch<TData = unknown>(
  queryKey: QueryKey,
  url: string,
  config?: AxiosRequestConfig,
  options?: Omit<UseQueryOptions<TData, TApiError>, 'queryKey' | 'queryFn'>,
) {
  return useQuery<TData, TApiError>({
    queryKey,
    queryFn: async () => {
      try {
        const response = await axiosInstance.get<TData>(url, config)
        return response.data
      } catch (error) {
        // Transform and throw the error so TanStack Query can catch it
        throw handleApiError(error)
      }
    },
    ...options,
  })
}

/**
 * Generic Mutation request composable using TanStack Query mutation
 */
export function useMutationRequest<TData = unknown, TVariables = unknown>(
  method: TMutaionMethod,
  url: string | ((variables: TVariables) => string),
  config?: AxiosRequestConfig,
  options?: UseMutationOptions<TData, TApiError, TVariables>,
) {
  return useMutation<TData, TApiError, TVariables>({
    mutationFn: async (variables: TVariables) => {
      try {
        const endpoint = typeof url === 'function' ? url(variables) : url

        let response
        switch (method) {
          case 'POST':
            response = await axiosInstance.post<TData>(endpoint, variables, config)
            break
          case 'PUT':
            response = await axiosInstance.put<TData>(endpoint, variables, config)
            break
          case 'PATCH':
            response = await axiosInstance.patch<TData>(endpoint, variables, config)
            break
          case 'DELETE':
            response = await axiosInstance.delete<TData>(endpoint, { ...config, data: variables })
            break
        }

        return response.data
      } catch (error) {
        // Transform and throw the error
        throw handleApiError(error)
      }
    },
    ...options,
  })
}

export function usePatch<TData = unknown, TVariables = unknown>(
  url: string | ((variables: TVariables) => string),
  config?: AxiosRequestConfig,
  options?: UseMutationOptions<TData, TApiError, TVariables>,
) {
  return useMutationRequest<TData, TVariables>('PATCH', url, config, options)
}
