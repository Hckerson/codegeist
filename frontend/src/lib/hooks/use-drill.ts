import { skipToken, useMutation, useQuery } from "@tanstack/react-query";
import { ACTION_KEYS, type ActionInput } from "@shared/actions";
import { drillRefetchInterval, drillRetry } from "@/lib/drill/polling";
import { forgeClient } from "@/lib/forge-client";

export const useStartDrill = () =>
    useMutation({
        mutationFn: (input: ActionInput<"startDrill">) =>
            forgeClient.invoke(ACTION_KEYS.startDrill, input),
    });

export const useDrill = (drillKey: string | null) =>
    useQuery({
        queryKey: [ACTION_KEYS.getDrill, drillKey],
        queryFn: drillKey
            ? () => forgeClient.invoke(ACTION_KEYS.getDrill, { drillKey })
            : skipToken,
        refetchInterval: (query) =>
            drillRefetchInterval(query.state.data, query.state.error),
        retry: drillRetry,
    });
