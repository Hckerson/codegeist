import { Callout } from "@/components/patterns/callout";
import { REPLAY_COPY } from "@/lib/constants";
import { useExplainIncident } from "@/lib/hooks/use-explain-incident";

export function ReplayNarration({ issueKey }: { issueKey: string }) {
    const explain = useExplainIncident(issueKey);
    if (!explain.data?.narrative.length) return null;
    return (
        <section aria-label={REPLAY_COPY.narration}>
            <Callout tone="note" title={REPLAY_COPY.narration}>
                {explain.data.narrative.map((line, index) => (
                    <p key={`${index}:${line}`}>{line}</p>
                ))}
            </Callout>
        </section>
    );
}
