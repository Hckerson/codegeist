import { QueryClient } from "@tanstack/react-query";
import { QUERY_STALE_TIME } from "@/lib/constants";

let browserQueryClient: QueryClient | undefined;

export const getQueryClient = () => {
    browserQueryClient ??= new QueryClient({
        defaultOptions: { queries: { staleTime: QUERY_STALE_TIME } },
    });
    return browserQueryClient;
};
