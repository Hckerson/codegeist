import { useMutation, useQuery } from "@tanstack/react-query";
import { FORGE_CONTEXT_QUERY_KEY } from "@/lib/constants";
import { forgeClient } from "@/lib/forge-client";
import type { ForgeModuleKey } from "@/lib/types/forge";

export const useForgeContext = () =>
    useQuery({
        queryKey: [FORGE_CONTEXT_QUERY_KEY],
        queryFn: forgeClient.context,
        staleTime: Number.POSITIVE_INFINITY,
    });

export const useOpenModule = () =>
    useMutation({
        mutationFn: ({
            moduleKey,
            path,
        }: {
            moduleKey: ForgeModuleKey;
            path: string;
        }) => forgeClient.openModule(moduleKey, path),
    });
