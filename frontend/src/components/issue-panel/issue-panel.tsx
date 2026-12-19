import { useId } from "react";
import { PanelBody } from "@/components/issue-panel/panel-body";
import { PANEL_COPY } from "@/lib/constants";

export function IssuePanel({ issueKey }: { issueKey: string | null }) {
    const headingId = useId();
    return (
        <section
            aria-labelledby={headingId}
            className="bg-background text-text flex min-w-80 flex-col gap-3 p-3"
        >
            <h2 id={headingId} className="text-h6">
                {PANEL_COPY.heading}
            </h2>
            <PanelBody issueKey={issueKey} />
        </section>
    );
}
