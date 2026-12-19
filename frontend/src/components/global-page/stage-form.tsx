import { type FormEvent, useState } from "react";
import { ErrorNotice } from "@/components/global-page/error-notice";
import { SetupCard } from "@/components/global-page/setup-card";
import { TextField } from "@/components/global-page/text-field";
import { Button } from "@/components/ui/button";
import { SETUP_COPY } from "@/lib/constants";
import { useStage } from "@/lib/hooks/use-stage";
import { formatLocalTime } from "@/lib/utils/local-time";

export function StageForm() {
    const stage = useStage();
    const [projectKey, setProjectKey] = useState("");

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        stage.mutate({ projectKey: projectKey.trim() });
    };

    return (
        <SetupCard title={SETUP_COPY.stage} hint={SETUP_COPY.stageHint}>
            <form onSubmit={submit} className="flex flex-col gap-4">
                <TextField
                    label={SETUP_COPY.projectKey}
                    name="projectKey"
                    required
                    value={projectKey}
                    placeholder={SETUP_COPY.projectKeyHint}
                    onChange={(event) =>
                        setProjectKey(event.target.value.toUpperCase())
                    }
                />
                <Button
                    type="submit"
                    variant="outline"
                    className="self-start"
                    disabled={stage.isPending}
                >
                    {stage.isPending ? SETUP_COPY.staging : SETUP_COPY.stage}
                </Button>
            </form>
            <div aria-live="polite" className="flex flex-col gap-1 text-sm">
                {stage.isError ? <ErrorNotice error={stage.error} /> : null}
                {stage.data ? (
                    <>
                        <p className="text-text">
                            {SETUP_COPY.stageDone(stage.data.incidentKey)}
                        </p>
                        <p className="text-text-secondary">
                            {SETUP_COPY.stageSteps(stage.data.stepCount)}{" "}
                            {SETUP_COPY.stageFinishes(
                                formatLocalTime(stage.data.finishesAt),
                            )}
                        </p>
                        <p className="text-text-secondary">
                            {SETUP_COPY.stageDrillHint}
                        </p>
                    </>
                ) : null}
            </div>
        </SetupCard>
    );
}
