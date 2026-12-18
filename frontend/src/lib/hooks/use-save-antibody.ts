import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ACTION_KEYS, type ActionInput } from "@shared/actions";
import { forgeClient } from "@/lib/forge-client";

export const useSaveAntibody = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: (input: ActionInput<"saveAntibody">) =>
            forgeClient.invoke(ACTION_KEYS.saveAntibody, input),
        onSuccess: () =>
            Promise.all([
                queryClient.invalidateQueries({
                    queryKey: [ACTION_KEYS.matchFingerprint],
                }),
                queryClient.invalidateQueries({
                    queryKey: [ACTION_KEYS.listIncidents],
                }),
            ]),
    });
};
