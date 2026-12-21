import { type ReactNode, useEffect, useReducer } from "react";
import { AntibodyForm } from "@/components/global-page/antibody-form";
import { PostmortemForm } from "@/components/global-page/postmortem-form";
import { SeedForm } from "@/components/global-page/seed-form";
import { SetupAside } from "@/components/global-page/setup-aside";
import { SetupStep } from "@/components/global-page/setup-step";
import { StageForm } from "@/components/global-page/stage-form";
import { PageHeader } from "@/components/patterns/page-header";
import { PageLayout } from "@/components/patterns/page-layout";
import { SETUP_CHECKLIST_COPY, SETUP_COPY, TAB_COPY } from "@/lib/constants";
import {
    checklistReducer,
    INITIAL_CHECKLIST,
    SETUP_STEPS,
    type SetupDone,
    type SetupStep as SetupStepId,
    stepRows,
} from "@/lib/setup/checklist";

const STEP_COPY: Record<SetupStepId, { title: string; why: string }> = {
    seed: { title: SETUP_COPY.seed, why: SETUP_COPY.seedHint },
    stage: { title: SETUP_COPY.stage, why: SETUP_COPY.stageHint },
    antibody: { title: SETUP_COPY.antibody, why: SETUP_COPY.antibodyHint },
    postmortem: {
        title: SETUP_COPY.postmortem,
        why: SETUP_COPY.postmortemHint,
    },
};

export function SetupView({
    step = null,
}: {
    step?: SetupStepId | null | undefined;
}) {
    const [state, dispatch] = useReducer(checklistReducer, INITIAL_CHECKLIST);

    useEffect(() => {
        if (step) dispatch({ type: "open", step });
    }, [step]);

    const done =
        (id: SetupStepId) =>
        ({ summary, site }: SetupDone) =>
            dispatch({ type: "complete", step: id, summary, site });

    const forms: Record<SetupStepId, ReactNode> = {
        seed: <SeedForm onDone={done("seed")} />,
        stage: <StageForm onDone={done("stage")} />,
        antibody: <AntibodyForm onDone={done("antibody")} />,
        postmortem: <PostmortemForm onDone={done("postmortem")} />,
    };

    return (
        <PageLayout
            header={
                <PageHeader
                    eyebrow={TAB_COPY.setup}
                    title={SETUP_CHECKLIST_COPY.title}
                    description={SETUP_CHECKLIST_COPY.description}
                />
            }
            aside={<SetupAside site={state.site} />}
        >
            <ol className="bg-card text-card-foreground ring-border-light rounded-xl px-5 ring-1">
                {stepRows(state).map((row) => (
                    <SetupStep
                        key={row.step}
                        row={row}
                        total={SETUP_STEPS.length}
                        title={STEP_COPY[row.step].title}
                        why={STEP_COPY[row.step].why}
                        onOpen={() =>
                            dispatch({ type: "open", step: row.step })
                        }
                    >
                        {forms[row.step]}
                    </SetupStep>
                ))}
            </ol>
        </PageLayout>
    );
}
