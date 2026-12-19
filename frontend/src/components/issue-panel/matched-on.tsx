import { Badge } from "@/components/ui/badge";
import { PANEL_COPY } from "@/lib/constants";

export function MatchedOn({ terms }: { terms: readonly string[] }) {
    if (terms.length === 0) return null;
    return (
        <div className="flex flex-col gap-1">
            <p className="text-caption text-text-muted">
                {PANEL_COPY.matchedSignals}
            </p>
            <ul className="flex flex-wrap gap-2">
                {terms.map((term) => (
                    <li key={term} className="min-w-0">
                        <Badge
                            variant="outline"
                            className="max-w-full truncate"
                        >
                            {term}
                        </Badge>
                    </li>
                ))}
            </ul>
        </div>
    );
}
