import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ACTION_KEYS, type ActionInput } from "@shared/actions";
import { forgeClient } from "@/lib/forge-client";

export const useStage = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: ActionInput<"stageIncident">) =>
            forgeClient.invoke(ACTION_KEYS.stageIncident, input),
        onSuccess: () =>
            queryClient.invalidateQueries({
                queryKey: [ACTION_KEYS.listIncidents],
            }),
    });
};
