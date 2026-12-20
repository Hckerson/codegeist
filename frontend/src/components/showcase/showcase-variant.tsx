import type { ShowcaseVariantProps } from "@/lib/types/showcase";
import { cn } from "@/lib/utils/cn";

export function ShowcaseVariant({
    label,
    className,
    children,
}: ShowcaseVariantProps) {
    return (
        <figure
            className={cn(
                "border-border bg-card flex min-w-0 flex-col gap-4 rounded-demo-lg border p-5",
                className,
            )}
        >
            <figcaption className="text-caption text-text-muted font-mono">
                {label}
            </figcaption>
            <div className="flex min-w-0 flex-1 flex-col justify-center">
                {children}
            </div>
        </figure>
    );
}
