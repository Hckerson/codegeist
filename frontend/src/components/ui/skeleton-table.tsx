import { SkeletonLine, type SkeletonProps } from "@/components/ui/skeleton";
import { SkeletonRooted } from "@/components/ui/skeleton-rooted";
import { cn } from "@/lib/utils/cn";
import { pickWidth } from "@/lib/utils/skeleton";

export type SkeletonTableProps = SkeletonProps & {
    rows?: number | undefined;
    columns?: number | undefined;
    header?: boolean | undefined;
};

export function SkeletonTable({
    rows = 5,
    columns = 4,
    header = true,
    className,
    ...root
}: SkeletonTableProps) {
    const grid = {
        gridTemplateColumns: `minmax(0,1.6fr) repeat(${Math.max(columns - 1, 0)}, minmax(0,1fr))`,
    };
    const cell = (r: number, c: number, head: boolean) => (
        <div
            key={c}
            className={cn(
                "flex min-w-0 items-center",
                c === columns - 1 && c > 0 && "justify-end",
            )}
        >
            <SkeletonLine
                className={
                    head
                        ? "text-stealth-2xs leading-3.5"
                        : "text-stealth-13 leading-4.5"
                }
                width={
                    head
                        ? `${38 + ((c * 17) % 24)}%`
                        : c === columns - 1 && c > 0
                          ? `${40 + ((r * 13) % 22)}%`
                          : `${pickWidth(r * 3 + c)}%`
                }
            />
        </div>
    );
    return (
        <SkeletonRooted
            root={{
                ...root,
                className: cn("flex flex-col text-start", className),
            }}
        >
            {header && (
                <div
                    className="border-border-light grid h-9 items-center gap-4 border-b px-3"
                    style={grid}
                >
                    {Array.from({ length: columns }, (_, c) =>
                        cell(0, c, true),
                    )}
                </div>
            )}
            {Array.from({ length: rows }, (_, r) => (
                <div
                    key={r}
                    className="border-border-light grid h-9 items-center gap-4 border-b px-3 last:border-b-0"
                    style={grid}
                >
                    {Array.from({ length: columns }, (_, c) =>
                        cell(r, c, false),
                    )}
                </div>
            ))}
        </SkeletonRooted>
    );
}
