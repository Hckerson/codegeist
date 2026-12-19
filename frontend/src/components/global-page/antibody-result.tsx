import { SETUP_COPY } from "@/lib/constants";
import type { Antibody } from "@/lib/types/antibody";
import { formatMoney } from "@/lib/utils/money";

const listOrNone = (items: readonly string[]) =>
    items.length > 0 ? items.join(", ") : SETUP_COPY.none;

export function AntibodyResult({ antibody }: { antibody: Antibody }) {
    const money = antibody.moneyLost.map((amount) => formatMoney(amount));
    return (
        <div className="flex flex-col gap-1">
            <p className="text-text">
                {SETUP_COPY.antibodyDone(antibody.incidentKey)}
            </p>
            <dl className="text-text-secondary grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                <dt>{SETUP_COPY.signals}</dt>
                <dd>{listOrNone(antibody.signals)}</dd>
                <dt>{SETUP_COPY.keywords}</dt>
                <dd>{listOrNone(antibody.keywords)}</dd>
                <dt>{SETUP_COPY.moneyLost}</dt>
                <dd className="font-mono">{listOrNone(money)}</dd>
            </dl>
        </div>
    );
}
