import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";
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
    useEffect(() => {
        let live = true;
        let stop: (() => void) | undefined;
        forgeClient
            .listenPath((path) => {
                setRoute(parsePagePath(path));
            })
            .then((unlisten) => {
                if (live) stop = unlisten;
                else unlisten();
            })
            .catch(() => undefined);
        return () => {
            live = false;
            stop?.();
        };
    }, []);
    const navigate = useCallback(
        (next: PageRoute) => {
            setRoute(next);
            mutate(pagePath(next));
        },
        [mutate],
    );
    return { route, navigate };
};
