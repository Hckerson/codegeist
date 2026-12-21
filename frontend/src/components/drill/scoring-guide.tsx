import { DRILL_PAGE_COPY } from "@/lib/constants";

export function ScoringGuide() {
    return (
        <ol className="text-stealth-13 text-text-muted flex list-decimal flex-col gap-2 ps-4">
            {DRILL_PAGE_COPY.scoringSteps.map((step) => (
                <li key={step}>{step}</li>
            ))}
        </ol>
    );
}
