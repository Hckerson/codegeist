import { type FormEvent, useId, useState } from "react";
import { AntibodyResult } from "@/components/global-page/antibody-result";
import { ErrorNotice } from "@/components/global-page/error-notice";
import { TextAreaField } from "@/components/global-page/text-area-field";
import { TextField } from "@/components/global-page/text-field";
import { Button } from "@/components/ui/button";
import { COMMON_COPY, SETUP_COPY } from "@/lib/constants";
import type { SetupFormProps } from "@/lib/setup/checklist";
import { useSaveAntibody } from "@/lib/hooks/use-save-antibody";
import { parseFirstChecks } from "@/lib/utils/first-checks";

export function AntibodyForm({ onDone }: SetupFormProps) {
    const save = useSaveAntibody();
    const confirmId = useId();
    const [issueKey, setIssueKey] = useState("");
    const [rootCause, setRootCause] = useState("");
    const [firstChecks, setFirstChecks] = useState("");
    const [confirming, setConfirming] = useState(false);

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setConfirming(true);
    };

    const confirm = () => {
        setConfirming(false);
        save.mutate(
            {
                issueKey: issueKey.trim(),
                rootCauseStep: rootCause.trim() || null,
                firstChecks: parseFirstChecks(firstChecks),
            },
            {
                onSuccess: (data) =>
                    onDone?.({
                        summary: SETUP_COPY.antibodyDone(data.incidentKey),
                    }),
            },
        );
    };

    return (
        <div className="flex flex-col gap-4">
            <form onSubmit={submit} className="flex flex-col gap-4">
                <TextField
                    label={SETUP_COPY.issueKey}
                    name="issueKey"
                    required
                    value={issueKey}
                    disabled={confirming}
                    onChange={(event) =>
                        setIssueKey(event.target.value.toUpperCase())
                    }
                />
                <TextAreaField
                    label={SETUP_COPY.rootCause}
                    hint={SETUP_COPY.rootCauseOptional}
                    name="rootCauseStep"
                    value={rootCause}
                    disabled={confirming}
                    onChange={(event) => setRootCause(event.target.value)}
                />
                <TextAreaField
                    label={SETUP_COPY.firstChecks}
                    hint={SETUP_COPY.firstChecksHint}
                    name="firstChecks"
                    value={firstChecks}
                    disabled={confirming}
                    onChange={(event) => setFirstChecks(event.target.value)}
                />
                {confirming ? null : (
                    <Button
                        type="submit"
                        variant="outline"
                        className="self-start"
                        disabled={save.isPending}
                    >
                        {save.isPending
                            ? SETUP_COPY.saving
                            : SETUP_COPY.antibody}
                    </Button>
                )}
            </form>
            {confirming ? (
                <div
                    role="group"
                    aria-labelledby={confirmId}
                    className="border-warning bg-warning-light flex flex-col gap-3 rounded-md border p-4"
                >
                    <p id={confirmId} className="text-text text-sm">
                        {SETUP_COPY.antibodyConfirm(issueKey.trim())}
                    </p>
                    <div className="flex gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={confirm}
                        >
                            {COMMON_COPY.confirm}
                        </Button>
                        <Button
                            type="button"
                            variant="ghost"
                            onClick={() => setConfirming(false)}
                        >
                            {COMMON_COPY.cancel}
                        </Button>
                    </div>
                </div>
            ) : null}
            <div aria-live="polite" className="flex flex-col gap-1 text-sm">
                {save.isError ? <ErrorNotice error={save.error} /> : null}
                {save.data ? <AntibodyResult antibody={save.data} /> : null}
            </div>
        </div>
    );
}
