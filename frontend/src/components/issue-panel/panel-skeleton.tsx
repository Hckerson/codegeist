import {
    Skeleton,
    SkeletonBlock,
    SkeletonLine,
} from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";
import { COMMON_COPY } from "@/lib/constants";

export function PanelSkeleton() {
    return (
        <Card>
            <CardContent>
                <Skeleton
                    label={COMMON_COPY.loading}
                    className="flex flex-col gap-3"
                >
                    <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 flex-1 flex-col gap-1">
                            <SkeletonLine className="text-label" width="70%" />
                            <SkeletonLine className="text-base" width="50%" />
                        </div>
                        <SkeletonBlock className="h-5 w-16 rounded-4xl" />
                    </div>
                    <div className="flex gap-2">
                        <SkeletonBlock className="h-5 w-12 rounded-4xl" />
                        <SkeletonBlock className="h-5 w-24 rounded-4xl" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <SkeletonLine
                            className="text-base"
                            lines={2}
                            width="80%"
                        />
                        <SkeletonLine
                            className="text-base"
                            lines={2}
                            width="60%"
                        />
                    </div>
                    <SkeletonBlock className="h-12 rounded-md" />
                    <SkeletonBlock className="h-7 w-24 rounded-md" />
                </Skeleton>
            </CardContent>
        </Card>
    );
}
