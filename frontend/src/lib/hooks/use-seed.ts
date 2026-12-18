import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ACTION_KEYS, type ActionInput } from "@shared/actions";
import { forgeClient } from "@/lib/forge-client";

export const useSeed = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: ActionInput<"seedWorkspace">) =>
            forgeClient.invoke(ACTION_KEYS.seedWorkspace, input),
        onSuccess: () =>
            Promise.all([
                queryClient.invalidateQueries({
                    queryKey: [ACTION_KEYS.listIncidents],
                }),
                queryClient.invalidateQueries({
                    queryKey: [ACTION_KEYS.listSingleResponders],
                }),
            ]),
    });
};
