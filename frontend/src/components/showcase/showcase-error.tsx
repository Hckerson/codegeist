import { ShowcaseVariant } from "@/components/showcase/showcase-variant";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { SHOWCASE_COPY } from "@/lib/constants";

const { error, variant } = SHOWCASE_COPY;

const OCCURRED_AT = new Date("2026-12-11T09:36:00+01:00");

const retry = () => new Promise((resolve) => setTimeout(resolve, 800));

export function ShowcaseError() {
    return (
        <div className="grid gap-4 md:grid-cols-2">
            <ShowcaseVariant label={variant.block}>
                <ErrorState
                    heading={error.blockTitle}
                    description={error.blockHint}
                    onRetry={retry}
                    code={error.code}
                    status={504}
                    requestId={error.requestId}
                    occurredAt={OCCURRED_AT}
                    details={error.details}
                >
                    <Button size="sm" variant="ghost">
                        {error.statusAction}
                    </Button>
                </ErrorState>
            </ShowcaseVariant>
            <div className="grid gap-4">
                <ShowcaseVariant label={variant.inlineDanger}>
                    <ErrorState
                        variant="inline"
                        heading={error.inlineDanger}
                        onRetry={retry}
                    />
                </ShowcaseVariant>
                <ShowcaseVariant label={variant.inlineWarning}>
                    <ErrorState
                        variant="inline"
                        tone="warning"
                        heading={error.inlineWarning}
                    />
                </ShowcaseVariant>
            </div>
        </div>
    );
}
