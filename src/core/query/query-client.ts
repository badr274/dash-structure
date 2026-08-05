import { QueryClient } from '@tanstack/vue-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 Minutes
      gcTime: 1000 * 60 * 30, // 30 Minutes Garbage Collection
      refetchOnWindowFocus: false,
      retry: (failureCount, error: any) => {
        // Do not retry on 401, 403 or 404
        if ([401, 403, 404].includes(error?.statusCode)) return false;
        return failureCount < 2;
      },
    },
    mutations: {
      retry: false,
    },
  },
});
