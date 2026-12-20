import { ShowcaseVariant } from "@/components/showcase/showcase-variant";
import { SkeletonCard } from "@/components/ui/skeleton-card";
import { SkeletonRow } from "@/components/ui/skeleton-row";
import { SkeletonTable } from "@/components/ui/skeleton-table";
import { SHOWCASE_COPY } from "@/lib/constants";

const { variant } = SHOWCASE_COPY;

export function ShowcaseSkeleton() {
    return (
        <div className="grid gap-4 md:grid-cols-3">
            <ShowcaseVariant label={variant.row}>
                <SkeletonRow count={4} />
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.card}>
                <SkeletonCard />
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.table}>
                <SkeletonTable rows={4} />
            </ShowcaseVariant>
        </div>
    );
}
