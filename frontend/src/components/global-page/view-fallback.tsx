import { SkeletonCard } from "@/components/ui/skeleton-card";
import { COMMON_COPY } from "@/lib/constants";

export function ViewFallback() {
    return <SkeletonCard media={false} label={COMMON_COPY.loading} />;
}
