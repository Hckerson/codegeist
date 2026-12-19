import { useContext } from "react";
import { Skeleton, type SkeletonProps } from "@/components/ui/skeleton";
import { SkeletonContext } from "@/lib/skeleton-context";

export function SkeletonRooted({
    root,
    children,
}: {
    root: SkeletonProps;
    children: React.ReactNode;
}) {
    const inside = useContext(SkeletonContext);
    if (inside)
        return (
            <div className={root.className} style={root.style}>
                {children}
            </div>
        );
    return <Skeleton {...root}>{children}</Skeleton>;
}
