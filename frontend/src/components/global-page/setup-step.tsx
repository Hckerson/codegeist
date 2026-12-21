import { type ReactNode, useId } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SETUP_CHECKLIST_COPY } from "@/lib/constants";
import { Check } from "@/lib/icons";
import type { StepRowState } from "@/lib/setup/checklist";
import { cn } from "@/lib/utils/cn";

type SetupStepProps = {
    row: StepRowState;
    total: number;
    title: string;
    why: string;
    onOpen: () => void;
    children: ReactNode;
};

export function SetupStep({
    row,
    total,
    title,
    why,
    onOpen,
    children,
}: SetupStepProps) {
    const bodyId = useId();
    const done = row.status === "done";
    return (
        <li
            aria-label={SETUP_CHECKLIST_COPY.stepLabel(row.number, total)}
            className="border-border-light flex gap-4 border-b py-5 last:border-b-0"
        >
            <span
                aria-hidden
                className={cn(
                    "text-label flex size-7 shrink-0 items-center justify-center rounded-full border tabular-nums",
                    done
                        ? "border-border-light bg-success-light text-success"
                        : row.expanded
                          ? "border-border-light text-text"
                          : "border-border-light text-text-muted",
                )}
            >
                {done ? <Check className="size-4" /> : row.number}
            </span>
            <div className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                    <div className="flex min-w-0 flex-col gap-0.5">
                        <h2 className="text-label text-text">
                            {row.expanded ? (
                                title
                            ) : (
                                <button
                                    type="button"
                                    aria-expanded={row.expanded}
                                    aria-controls={bodyId}
                                    onClick={onOpen}
                                    className="text-left hover:underline"
                                >
                                    {title}
                                </button>
                            )}
                        </h2>
                        <p className="text-text-secondary text-sm">{why}</p>
                    </div>
                    <Badge variant={done ? "secondary" : "outline"}>
                        {SETUP_CHECKLIST_COPY.status[row.status]}
                    </Badge>
                </div>
                {done && !row.expanded ? (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="text-text min-w-0 text-sm">
                            {row.summary}
                        </p>
                        <Button variant="ghost" size="sm" onClick={onOpen}>
                            {SETUP_CHECKLIST_COPY.runAgain}
                        </Button>
                    </div>
                ) : null}
                <div id={bodyId} hidden={!row.expanded}>
                    {children}
                </div>
            </div>
        </li>
    );
}
