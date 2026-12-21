import { type FormEvent, useState } from "react";
import { ErrorNotice } from "@/components/global-page/error-notice";
import { TextField } from "@/components/global-page/text-field";
import { Button } from "@/components/ui/button";
import { SETUP_COPY } from "@/lib/constants";
import type { SetupFormProps } from "@/lib/setup/checklist";
import { useSeed } from "@/lib/hooks/use-seed";

export function SeedForm({ onDone }: SetupFormProps) {
    const seed = useSeed();
    const [projectKey, setProjectKey] = useState("");
    const [spaceKey, setSpaceKey] = useState("");

    const submit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const space = spaceKey.trim();
        const project = projectKey.trim();
        seed.mutate(
            {
                projectKey: project,
                ...(space ? { spaceKey: space } : {}),
            },
            {
                onSuccess: (data) =>
                    onDone?.({
                        summary: SETUP_COPY.seedDone(
                            data.incidentKeys.length,
                            data.antibodyCount,
                        ),
                        site: { projectKey: project, spaceKey: space },
                    }),
            },
        );
    };

    return (
        <div className="flex flex-col gap-4">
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
                <TextField
                    label={SETUP_COPY.spaceKey}
                    hint={SETUP_COPY.spaceKeyOptional}
                    name="spaceKey"
                    value={spaceKey}
                    onChange={(event) => setSpaceKey(event.target.value)}
                />
                <Button
                    type="submit"
                    variant="outline"
                    className="self-start"
                    disabled={seed.isPending}
                >
                    {seed.isPending ? SETUP_COPY.seeding : SETUP_COPY.seed}
                </Button>
            </form>
            <div aria-live="polite" className="flex flex-col gap-1 text-sm">
                {seed.isError ? <ErrorNotice error={seed.error} /> : null}
                {seed.data ? (
                    <>
                        <p className="text-text">
                            {SETUP_COPY.seedDone(
                                seed.data.incidentKeys.length,
                                seed.data.antibodyCount,
                            )}
                        </p>
                        <p className="text-text-secondary">
                            {SETUP_COPY.seedPages(seed.data.pageIds.length)}
                        </p>
                        {seed.data.pageErrors.length > 0 ? (
                            <div
                                role="status"
                                className="border-warning bg-warning-light text-text flex flex-col gap-1 rounded-md border p-3"
                            >
                                <p>
                                    {SETUP_COPY.seedPageErrors(
                                        seed.data.pageErrors.length,
                                    )}
                                </p>
                                <ul className="text-caption flex flex-col gap-1 font-mono">
                                    {seed.data.pageErrors.map((pageError) => (
                                        <li key={pageError}>{pageError}</li>
                                    ))}
                                </ul>
                            </div>
                        ) : null}
                        <p className="text-text-secondary font-mono">
                            {seed.data.incidentKeys.join(", ")}
                        </p>
                    </>
                ) : null}
            </div>
        </div>
    );
}
