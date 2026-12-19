import { useCallback } from "react";
import { DRILL_NOT_FOUND_CODE } from "@/lib/constants";
import { ForgeBridgeError } from "@/lib/forge-client";
import { useDrill, useStartDrill } from "@/lib/hooks/use-drill";
import type { PageRoute } from "@/lib/types/forge";

const isNotADrill = (error: unknown): boolean =>
    error instanceof ForgeBridgeError && error.code === DRILL_NOT_FOUND_CODE;

export const useDrillSession = (
    route: PageRoute,
    navigate: (next: PageRoute) => void,
) => {
    const routeKey = route.tab === "drill" ? route.issueKey : null;
    const drill = useDrill(routeKey);
    const notADrill = isNotADrill(drill.error);
    const start = useStartDrill();
    const { mutate } = start;
    const startDrill = useCallback(
        (incidentKey: string) =>
            mutate(
                { incidentKey },
                {
                    onSuccess: ({ drillKey }) =>
                        navigate({ tab: "drill", issueKey: drillKey }),
                },
            ),
        [mutate, navigate],
    );
    return {
        drillKey: routeKey && !notADrill ? routeKey : null,
        incidentKey: routeKey && notADrill ? routeKey : null,
        drill,
        start,
        startDrill,
    };
};
