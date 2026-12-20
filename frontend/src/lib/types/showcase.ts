import type { ReactNode } from "react";

export type ShowcaseItem = {
    id: string;
    name: string;
    source: string;
    url: string;
};

export type ShowcaseVariantProps = {
    label: string;
    className?: string | undefined;
    children: ReactNode;
};
