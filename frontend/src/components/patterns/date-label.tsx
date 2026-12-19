import type { ReactNode } from "react";

export function DateLabel({ children }: { children: ReactNode }) {
    return (
        <h3 className="text-text-secondary mt-8 mb-5 text-xs tabular-nums">
            {children}
        </h3>
    );
}
