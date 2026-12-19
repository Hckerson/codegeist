import { COMMON_COPY } from "@/lib/constants";

export function SkeletonSlot() {
    return (
        <div
            data-slot="skeleton"
            role="status"
            aria-busy="true"
            className="bg-skeleton h-40 rounded-md"
        >
            <span className="sr-only">{COMMON_COPY.loading}</span>
        </div>
    );
}
