import { UsageMeter } from "@/components/ui/usage-meter";
import { MINOR_UNITS_PER_MAJOR, REPLAY_COPY } from "@/lib/constants";
import { meterReadings } from "@/lib/replay/meter";
import type { Exposure, Money } from "@/lib/types/replay";

type MoneyMeterProps = {
    atOffset: readonly Money[];
    exposure: readonly Exposure[];
    elapsedMinutes: number;
};

export function MoneyMeter({
    atOffset,
    exposure,
    elapsedMinutes,
}: MoneyMeterProps) {
    const finals = exposure.map(({ currency, totalMinor }) => ({
        currency,
        amountMinor: totalMinor,
    }));
    const readings = meterReadings(atOffset, finals, elapsedMinutes);
    const shown = finals.map(
        (final) =>
            readings.find((reading) => reading.currency === final.currency) ??
            null,
    );
    return (
        <div className="flex flex-col gap-4">
            {finals.map((final, index) => {
                const reading = shown[index];
                const now =
                    atOffset.find(
                        (amount) => amount.currency === final.currency,
                    )?.amountMinor ?? 0;
                return (
                    <UsageMeter
                        key={final.currency}
                        label={REPLAY_COPY.moneyMeter}
                        max={final.amountMinor / MINOR_UNITS_PER_MAJOR}
                        value={now / MINOR_UNITS_PER_MAJOR}
                        unit={final.currency}
                        decimals={0}
                        warnAt={1}
                        action={
                            reading ? (
                                <span className="text-text-muted text-xs tabular-nums">
                                    {reading.perHour} {REPLAY_COPY.perHour}
                                </span>
                            ) : null
                        }
                    />
                );
            })}
        </div>
    );
}
