import { PanelBody } from "@/components/issue-panel/panel-body";
import { PageHeader } from "@/components/patterns/page-header";
import { APP_NAME, PANEL_COPY } from "@/lib/constants";

export function IssuePanel({ issueKey }: { issueKey: string | null }) {
    return (
        <section
            aria-label={PANEL_COPY.heading}
            className="bg-background text-text flex min-w-80 flex-col gap-3 p-3"
        >
            <PageHeader eyebrow={APP_NAME} title={PANEL_COPY.heading} />
            <PanelBody issueKey={issueKey} />
        </section>
    );
}
