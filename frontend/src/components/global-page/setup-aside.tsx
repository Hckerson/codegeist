import { AsideSection } from "@/components/patterns/aside-section";
import { KeyValue } from "@/components/patterns/key-value";
import { KeyValueList } from "@/components/patterns/key-value-list";
import { SETUP_CHECKLIST_COPY } from "@/lib/constants";
import type { SetupSite } from "@/lib/setup/checklist";

export function SetupAside({ site }: { site: SetupSite }) {
    return (
        <>
            <AsideSection title={SETUP_CHECKLIST_COPY.site}>
                <KeyValueList>
                    <KeyValue label={SETUP_CHECKLIST_COPY.siteProject}>
                        {site.projectKey ?? SETUP_CHECKLIST_COPY.siteUnknown}
                    </KeyValue>
                    <KeyValue label={SETUP_CHECKLIST_COPY.siteSpace}>
                        {site.spaceKey ?? SETUP_CHECKLIST_COPY.siteUnknown}
                    </KeyValue>
                </KeyValueList>
            </AsideSection>
            <AsideSection title={SETUP_CHECKLIST_COPY.judges}>
                <ul className="text-text-secondary flex list-disc flex-col gap-2 pl-4">
                    {SETUP_CHECKLIST_COPY.judgesPoints.map((point) => (
                        <li key={point}>{point}</li>
                    ))}
                </ul>
            </AsideSection>
        </>
    );
}
