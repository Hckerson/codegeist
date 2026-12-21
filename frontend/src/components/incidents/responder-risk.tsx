import { KeyValue } from "@/components/patterns/key-value";
import { KeyValueList } from "@/components/patterns/key-value-list";
import { SkeletonLine, Skeleton } from "@/components/ui/skeleton";
import { INCIDENTS_PAGE_COPY } from "@/lib/constants";
import { useSingleResponders } from "@/lib/hooks/use-single-responders";
import { responderRisks } from "@/lib/incidents/aside";

const SKELETON_LINES = 2;

export function ResponderRisk() {
    const responders = useSingleResponders();

    if (responders.data) {
        const risks = responderRisks(responders.data);
        if (risks.length === 0)
            return (
                <p className="text-stealth-13 text-text-muted">
                    {INCIDENTS_PAGE_COPY.singleResponderNone}
                </p>
            );
        return (
            <KeyValueList>
                {risks.map((risk) => (
                    <KeyValue key={risk.component} label={risk.component}>
                        {`${risk.displayName} · ${risk.incidents}`}
                    </KeyValue>
                ))}
            </KeyValueList>
        );
    }
    if (responders.isError)
        return (
            <p className="text-stealth-13 text-text-muted">
                {INCIDENTS_PAGE_COPY.error}
            </p>
        );
    return (
        <Skeleton label={INCIDENTS_PAGE_COPY.loading}>
            <SkeletonLine lines={SKELETON_LINES} />
        </Skeleton>
    );
}
