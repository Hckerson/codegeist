import {
    SkeletonCircle,
    SkeletonLine,
    type SkeletonProps,
} from "@/components/ui/skeleton";
import { SkeletonRooted } from "@/components/ui/skeleton-rooted";
import { cn } from "@/lib/utils/cn";
import { pickWidth } from "@/lib/utils/skeleton";

export type SkeletonRowProps = SkeletonProps & {
    count?: number | undefined;
    avatar?: boolean | undefined;
    meta?: boolean | undefined;
    trailing?: boolean | undefined;
};

export function SkeletonRow({
    count = 3,
    avatar = true,
    meta = true,
    trailing = true,
    className,
    ...root
}: SkeletonRowProps) {
    return (
        <SkeletonRooted
            root={{ ...root, className: cn("flex flex-col", className) }}
        >
            {Array.from({ length: count }, (_, i) => (
                <div key={i} className="flex items-center gap-3 py-2">
                    {avatar && <SkeletonCircle size={32} />}
                    <div className="flex min-w-0 flex-1 flex-col">
                        <SkeletonLine
                            className="text-stealth-13 leading-4.5"
                            width={`${pickWidth(i) * 0.6}%`}
                        />
                        {meta && (
                            <SkeletonLine
                                className="text-stealth-12 leading-4.5"
                                width={`${pickWidth(i + 3) * 0.9}%`}
                            />
                        )}
                    </div>
                    {trailing && (
                        <SkeletonLine
                            className="text-stealth-12 leading-4.5"
                            width={28 + (i % 3) * 6}
                        />
                    )}
                </div>
            ))}
        </SkeletonRooted>
    );
}
