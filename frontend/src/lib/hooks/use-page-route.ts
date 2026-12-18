import { useMutation } from "@tanstack/react-query";
import { useCallback, useState } from "react";
import { forgeClient } from "@/lib/forge-client";
import { pagePath, parsePagePath } from "@/lib/routing/page-path";
import type { PageRoute } from "@/lib/types/forge";

export const usePageRoute = (initialPath: string) => {
    const [route, setRoute] = useState<PageRoute>(() =>
        parsePagePath(initialPath),
    );
    const push = useMutation({
        mutationFn: (path: string) => forgeClient.pushPath(path),
    });
    const { mutate } = push;
    const navigate = useCallback(
        (next: PageRoute) => {
            setRoute(next);
            mutate(pagePath(next));
        },
        [mutate],
    );
    return { route, navigate };
};
