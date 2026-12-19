import { createContext, useContext } from "react";

export const PreviewPlayContext = createContext<boolean | null>(null);

export function usePreviewPlay() {
    return useContext(PreviewPlayContext);
}
