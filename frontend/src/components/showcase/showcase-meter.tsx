import { ShowcaseVariant } from "@/components/showcase/showcase-variant";
import { UsageMeter } from "@/components/ui/usage-meter";
import { SHOWCASE_COPY } from "@/lib/constants";
import {
    SHOWCASE_EXPOSURE_NGN,
    SHOWCASE_STORAGE_SEGMENTS,
} from "@/lib/mocks/showcase";

const { meter, variant } = SHOWCASE_COPY;

export function ShowcaseMeter() {
    return (
        <div className="grid gap-4 md:grid-cols-3">
            <ShowcaseVariant label={`${variant.ok}, ${variant.md}`}>
                <UsageMeter
                    label={meter.money}
                    max={SHOWCASE_EXPOSURE_NGN}
                    value={SHOWCASE_EXPOSURE_NGN * 0.46}
                    unit={meter.unit}
                    decimals={0}
                    warnAt={1}
                />
            </ShowcaseVariant>
            <ShowcaseVariant label={`${variant.warning}, ${variant.sm}`}>
                <UsageMeter
                    label={meter.drills}
                    max={10}
                    value={9}
                    decimals={0}
                    size="sm"
                />
            </ShowcaseVariant>
            <ShowcaseVariant label={`${variant.over}, ${variant.sm}`}>
                <UsageMeter
                    label={meter.actions}
                    max={12}
                    value={14}
                    decimals={0}
                    size="sm"
                />
            </ShowcaseVariant>
            <ShowcaseVariant
                label={variant.segments}
                className="md:col-span-2"
            >
                <UsageMeter
                    label={meter.quota}
                    max={10}
                    segments={SHOWCASE_STORAGE_SEGMENTS}
                    unit={meter.storageUnit}
                    legend
                />
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.loading}>
                <UsageMeter
                    label={meter.money}
                    max={SHOWCASE_EXPOSURE_NGN}
                    unit={meter.unit}
                    loading
                />
            </ShowcaseVariant>
        </div>
    );
}
