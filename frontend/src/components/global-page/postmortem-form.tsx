import { type FormEvent, useId, useState } from "react";
import { ErrorNotice } from "@/components/global-page/error-notice";
import { TextField } from "@/components/global-page/text-field";
import { Button } from "@/components/ui/button";
import { COMMON_COPY, SETUP_COPY } from "@/lib/constants";
import type { SetupFormProps } from "@/lib/setup/checklist";
import { useSavePostmortem } from "@/lib/hooks/use-save-postmortem";

export function PostmortemForm({ onDone }: SetupFormProps) {
    const save = useSavePostmortem();
    const confirmId = useId();
    const [issueKey, setIssueKey] = useState("");
    const [spaceKey, setSpaceKey] = useState("");
    const [confirming, setConfirming] = useState(false);
    const input = { issueKey: issueKey.trim(), spaceKey: spaceKey.trim() };

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setConfirming(true);
    };

    const confirm = () => {
        setConfirming(false);
        save.mutate(input, {
            onSuccess: () =>
                onDone?.({
                    summary: SETUP_COPY.postmortemDone,
                    site: { spaceKey: input.spaceKey },
                }),
        });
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
                <TextField
                    label={SETUP_COPY.spaceKey}
                    name="spaceKey"
                    required
                    value={spaceKey}
                    disabled={confirming}
                    onChange={(event) => setSpaceKey(event.target.value)}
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
                            : SETUP_COPY.postmortem}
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
                        {SETUP_COPY.postmortemConfirm(
                            input.issueKey,
                            input.spaceKey,
                        )}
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
                {save.data ? (
                    <>
                        <p className="text-text">{SETUP_COPY.postmortemDone}</p>
                        <p className="text-text-secondary">
                            {SETUP_COPY.pageId}:{" "}
                            <code className="font-mono">
                                {save.data.pageId}
                            </code>
                        </p>
                        <a
                            href={save.data.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-text self-start underline underline-offset-4"
                        >
                            {SETUP_COPY.openPage}
                        </a>
                    </>
                ) : null}
            </div>
        </div>
    );
}
