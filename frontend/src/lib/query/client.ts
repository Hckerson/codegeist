import { QueryClient } from "@tanstack/react-query";
import { QUERY_STALE_TIME } from "@/lib/constants";
import { seedPreviewCache } from "@/lib/mocks/preview-cache";

let browserQueryClient: QueryClient | undefined;

const createQueryClient = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { staleTime: QUERY_STALE_TIME } },
    });
    seedPreviewCache(queryClient);
    return queryClient;
};

export const getQueryClient = () => {
    browserQueryClient ??= createQueryClient();
    return browserQueryClient;
};
