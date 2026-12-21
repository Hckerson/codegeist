import type { ScoreLine } from "@/lib/drill/view-model";

export const deltaFormat = (line: Pick<ScoreLine, "currency">) =>
    line.currency
        ? ({
              style: "currency",
              currency: line.currency,
              currencyDisplay: "narrowSymbol",
          } as const)
        : ({ style: "unit", unit: "minute", unitDisplay: "short" } as const);
