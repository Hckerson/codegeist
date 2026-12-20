import { LiveIndicator } from "@/components/live-indicator";
import { LiveIndicatorDemo } from "@/components/live-indicator-demo";
import { ShowcaseVariant } from "@/components/showcase/showcase-variant";
import { SHOWCASE_COPY } from "@/lib/constants";

const { variant, viewers } = SHOWCASE_COPY;

export function ShowcaseLive() {
    return (
        <div className="grid gap-4 md:grid-cols-4">
            <ShowcaseVariant label={variant.withViewers}>
                <div className="flex justify-center">
                    <LiveIndicator viewers={viewers} />
                </div>
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.noViewers}>
                <div className="flex justify-center">
                    <LiveIndicator />
                </div>
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.reconnecting}>
                <div className="flex justify-center">
                    <LiveIndicator viewers={viewers} reconnecting />
                </div>
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.interactive}>
                <LiveIndicatorDemo />
            </ShowcaseVariant>
        </div>
    );
}
