import {
    skipToken,
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";
import { useEffect } from "react";
import { ACTION_KEYS, type ActionInput } from "@shared/actions";
import { drillRefetchInterval, drillRetry } from "@/lib/drill/polling";
import { forgeClient } from "@/lib/forge-client";

const DRILLS_KEY = [ACTION_KEYS.listDrills] as const;

export const useDrills = () =>
    useQuery({
        queryKey: DRILLS_KEY,
        queryFn: () => forgeClient.invoke(ACTION_KEYS.listDrills, {}),
    });

export const useStartDrill = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: ActionInput<"startDrill">) =>
            forgeClient.invoke(ACTION_KEYS.startDrill, input),
        onSuccess: () =>
            queryClient.invalidateQueries({ queryKey: DRILLS_KEY }),
    });
};

export const useDrill = (drillKey: string | null) => {
    const queryClient = useQueryClient();
    const query = useQuery({
        queryKey: [ACTION_KEYS.getDrill, drillKey],
        queryFn: drillKey
            ? () => forgeClient.invoke(ACTION_KEYS.getDrill, { drillKey })
            : skipToken,
        refetchInterval: (state) =>
            drillRefetchInterval(state.state.data, state.state.error),
        retry: drillRetry,
    });
    const done = query.data?.status === "done";
    useEffect(() => {
        if (done) void queryClient.invalidateQueries({ queryKey: DRILLS_KEY });
    }, [done, queryClient]);
    return query;
};
