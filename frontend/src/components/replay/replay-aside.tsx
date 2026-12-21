import { AsideSection } from "@/components/patterns/aside-section";
import { Leaderboard } from "@/components/replay/leaderboard";
import { MoneyMeter } from "@/components/replay/money-meter";
import { ReplayNarration } from "@/components/replay/replay-narration";
import { REPLAY_COPY } from "@/lib/constants";
import { useExplainIncident } from "@/lib/hooks/use-explain-incident";
import type { LeaderboardEntry, Money, Replay } from "@/lib/types/replay";

type ReplayAsideProps = {
    replay: Replay;
    money: readonly Money[];
    elapsedMinutes: number;
    entries: LeaderboardEntry[];
};

export function ReplayAside({
    replay,
    money,
    elapsedMinutes,
    entries,
}: ReplayAsideProps) {
    const narrative = useExplainIncident(replay.incidentKey).data?.narrative;
    return (
        <>
            <AsideSection title={REPLAY_COPY.moneyMeter}>
                <MoneyMeter
                    atOffset={money}
                    exposure={replay.exposure}
                    elapsedMinutes={elapsedMinutes}
                />
            </AsideSection>
            <AsideSection title={REPLAY_COPY.responders}>
                <Leaderboard entries={entries} />
            </AsideSection>
            {narrative?.length ? (
                <AsideSection title={REPLAY_COPY.narration}>
                    <ReplayNarration narrative={narrative} />
                </AsideSection>
            ) : null}
        </>
    );
}
