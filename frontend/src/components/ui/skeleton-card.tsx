import {
    SkeletonBlock,
    SkeletonCircle,
    SkeletonLine,
    type SkeletonProps,
} from "@/components/ui/skeleton";
import { SkeletonRooted } from "@/components/ui/skeleton-rooted";
import { cn } from "@/lib/utils/cn";

export type SkeletonCardProps = SkeletonProps & {
    media?: boolean | number | undefined;
    lines?: number | undefined;
    footer?: boolean | undefined;
};

export function SkeletonCard({
    media = true,
    lines = 2,
    footer = true,
    className,
    ...root
}: SkeletonCardProps) {
    return (
        <SkeletonRooted
            root={{
                ...root,
                className: cn(
                    "flex flex-col overflow-hidden rounded-demo-xl border border-border-light",
                    className,
                ),
            }}
        >
            {media !== false && (
                <SkeletonBlock
                    className="h-auto rounded-none"
                    style={{ aspectRatio: media === true ? 16 / 9 : media }}
                />
            )}
            <div className="flex flex-col gap-1.5 p-4">
                <SkeletonLine
                    className="text-stealth-15 leading-5"
                    width="58%"
                />
                {lines > 0 && (
                    <SkeletonLine
                        className="text-stealth-13 leading-4.75"
                        lines={lines}
                        width="70%"
                    />
                )}
            </div>
            {footer && (
                <div className="border-border-light flex items-center gap-2 border-t px-4 py-3">
                    <SkeletonCircle size={20} />
                    <SkeletonLine
                        className="text-stealth-12 me-auto leading-4.5"
                        width="34%"
                    />
                    <SkeletonBlock className="h-7 w-16 rounded-demo-md" />
                </div>
            )}
        </SkeletonRooted>
    );
}
