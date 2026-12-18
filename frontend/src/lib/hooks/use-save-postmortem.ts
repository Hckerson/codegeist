import { useMutation } from "@tanstack/react-query";
import { ACTION_KEYS, type ActionInput } from "@shared/actions";
import { forgeClient } from "@/lib/forge-client";

export const useSavePostmortem = () =>
    useMutation({
        mutationFn: (input: ActionInput<"savePostmortem">) =>
            forgeClient.invoke(ACTION_KEYS.savePostmortem, input),
    });
