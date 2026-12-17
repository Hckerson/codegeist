import { useQuery } from "@tanstack/react-query";
import { RESOLVER_ACTIONS } from "@/lib/constants";
import { forgeClient } from "@/lib/forge-client";
import { healthPayloadSchema } from "@/lib/types/forge";

export const useForgeHealth = () =>
    useQuery({
        queryKey: [RESOLVER_ACTIONS.health],
        queryFn: () =>
            forgeClient.invoke(RESOLVER_ACTIONS.health, healthPayloadSchema),
    });
