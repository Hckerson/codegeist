import { QueryClient } from "@tanstack/react-query";
import { QUERY_STALE_TIME } from "@/lib/constants";

const previewCache = import.meta.env.DEV
    ? await import("@/lib/mocks/preview-cache")
    : null;

let browserQueryClient: QueryClient | undefined;

const createQueryClient = () => {
    const queryClient = new QueryClient({
        defaultOptions: { queries: { staleTime: QUERY_STALE_TIME } },
    });
    previewCache?.seedPreviewCache(queryClient);
    return queryClient;
};

export const getQueryClient = () => {
    browserQueryClient ??= createQueryClient();
    return browserQueryClient;
};
