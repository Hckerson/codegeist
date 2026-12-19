import { MatchChips } from "@/components/issue-panel/match-chips";
import { MatchedOn } from "@/components/issue-panel/matched-on";
import { QuoteBlock } from "@/components/patterns/quote-block";
import { StatPair } from "@/components/patterns/stat-pair";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { PANEL_COPY } from "@/lib/constants";
import type { PanelCard } from "@/lib/panel/panel-card";

type MatchCardProps = {
    card: PanelCard;
    onReplay: (incidentKey: string) => void;
    isOpening: boolean;
};

export function MatchCard({ card, onReplay, isOpening }: MatchCardProps) {
    const hasStats = card.moneyLost !== null || card.timeToFix !== null;
    return (
        <Card>
            <CardHeader>
                <CardTitle className="break-words">{card.heading}</CardTitle>
                <CardDescription className="break-words">
                    {card.title}
                </CardDescription>
                <CardAction>
                    <Badge variant="outline" className="tabular-nums">
                        {card.scoreLabel}
                    </Badge>
                </CardAction>
            </CardHeader>
            <CardContent>
                <MatchChips card={card} />
                {hasStats ? (
                    <dl className="grid grid-cols-2 gap-3">
                        {card.moneyLost ? (
                            <StatPair
                                label={PANEL_COPY.moneyLost}
                                value={card.moneyLost}
                            />
                        ) : null}
                        {card.timeToFix ? (
                            <StatPair
                                label={PANEL_COPY.timeToFix}
                                value={card.timeToFix}
                            />
                        ) : null}
                    </dl>
                ) : null}
                {card.rootCause ? (
                    <QuoteBlock label={PANEL_COPY.rootCause}>
                        {card.rootCause}
                    </QuoteBlock>
                ) : null}
                {card.firstChecks.length > 0 ? (
                    <div className="flex flex-col gap-1">
                        <p className="text-caption text-text-muted">
                            {PANEL_COPY.firstChecks}
                        </p>
                        <ol className="text-text flex list-decimal flex-col gap-1 pl-5 text-base">
                            {card.firstChecks.map((check) => (
                                <li key={check} className="break-words">
                                    {check}
                                </li>
                            ))}
                        </ol>
                    </div>
                ) : null}
                <MatchedOn terms={card.matchedOn} />
            </CardContent>
            <Separator />
            <CardFooter>
                <Button
                    variant="outline"
                    size="sm"
                    disabled={isOpening}
                    onClick={() => onReplay(card.incidentKey)}
                >
                    {PANEL_COPY.replay}
                </Button>
            </CardFooter>
        </Card>
    );
}
