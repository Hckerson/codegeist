import { useEffect } from "react";
import { forgeClient } from "@/lib/forge-client";

export const useProductTheme = () => {
    useEffect(() => {
        forgeClient.followProductTheme().catch(() => undefined);
    }, []);
};
