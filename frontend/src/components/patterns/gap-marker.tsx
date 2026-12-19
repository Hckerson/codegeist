import type { ReactNode } from "react";

export function GapMarker({ children }: { children: ReactNode }) {
    return (
        <p className="text-text-muted my-6 ps-23 text-sm" role="note">
            {children}
        </p>
    );
}
