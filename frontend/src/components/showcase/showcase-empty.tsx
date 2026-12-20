import { ShowcaseVariant } from "@/components/showcase/showcase-variant";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { SHOWCASE_COPY } from "@/lib/constants";

const { empty, variant } = SHOWCASE_COPY;

export function ShowcaseEmpty() {
    return (
        <div className="grid gap-4 md:grid-cols-3">
            <ShowcaseVariant label={variant.firstUse}>
                <EmptyState
                    variant="first-use"
                    heading={empty.firstUseTitle}
                    description={empty.firstUseHint}
                >
                    <Button size="sm">{empty.primaryAction}</Button>
                    <Button size="sm" variant="ghost">
                        {empty.secondaryAction}
                    </Button>
                </EmptyState>
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.noResults}>
                <EmptyState
                    variant="no-results"
                    size="sm"
                    heading={empty.noResultsTitle}
                    description={empty.noResultsHint}
                />
            </ShowcaseVariant>
            <ShowcaseVariant label={variant.inboxZero}>
                <EmptyState
                    variant="inbox-zero"
                    heading={empty.inboxZeroTitle}
                    description={empty.inboxZeroHint}
                />
            </ShowcaseVariant>
        </div>
    );
}
