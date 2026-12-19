import { Badge } from "@/components/ui/badge";
import { SeverityBadge } from "@/components/ui/severity-badge";
import { PANEL_COPY } from "@/lib/constants";
import type { PanelCard } from "@/lib/panel/panel-card";

export function MatchChips({ card }: { card: PanelCard }) {
    const { severity, sameComponent, singleResponder } = card;
    if (!severity && !sameComponent && !singleResponder) return null;
    return (
        <div className="flex flex-wrap gap-2">
            {severity ? <SeverityBadge severity={severity} /> : null}
            {sameComponent ? (
                <Badge variant="secondary">{PANEL_COPY.sameComponent}</Badge>
            ) : null}
            {singleResponder ? (
                <Badge
                    variant="incident"
                    title={singleResponder.label}
                    aria-label={singleResponder.label}
                >
                    {singleResponder.initials}
                </Badge>
            ) : null}
        </div>
    );
}
