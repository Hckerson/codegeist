import { SETUP_STEPS } from "@/lib/constants";
import type { SetupStep } from "@/lib/types/forge";

export { SETUP_STEPS };
export type { SetupStep };

export type SetupSite = {
    projectKey: string | null;
    spaceKey: string | null;
};

export type ChecklistState = {
    open: SetupStep | null;
    done: Partial<Record<SetupStep, string>>;
    site: SetupSite;
};

export type ChecklistAction =
    | {
          type: "complete";
          step: SetupStep;
          summary: string;
          site?: Partial<SetupSite> | undefined;
      }
    | { type: "open"; step: SetupStep };

export type StepRowState = {
    step: SetupStep;
    number: number;
    status: "todo" | "done";
    expanded: boolean;
    summary: string | null;
};

export const INITIAL_CHECKLIST: ChecklistState = {
    open: SETUP_STEPS[0],
    done: {},
    site: { projectKey: null, spaceKey: null },
};

const nextOpen = (
    done: ChecklistState["done"],
    after: SetupStep,
): SetupStep | null => {
    const start = SETUP_STEPS.indexOf(after);
    const ordered = [
        ...SETUP_STEPS.slice(start + 1),
        ...SETUP_STEPS.slice(0, start),
    ];
    return ordered.find((step) => done[step] === undefined) ?? null;
};

const mergeSite = (
    site: SetupSite,
    update: Partial<SetupSite> | undefined,
): SetupSite => ({
    projectKey: update?.projectKey?.trim() || site.projectKey,
    spaceKey: update?.spaceKey?.trim() || site.spaceKey,
});

export const checklistReducer = (
    state: ChecklistState,
    action: ChecklistAction,
): ChecklistState => {
    if (action.type === "open") return { ...state, open: action.step };
    const done = { ...state.done, [action.step]: action.summary };
    return {
        open: nextOpen(done, action.step),
        done,
        site: mergeSite(state.site, action.site),
    };
};

export const stepRows = (state: ChecklistState): StepRowState[] =>
    SETUP_STEPS.map((step, index) => ({
        step,
        number: index + 1,
        status: state.done[step] === undefined ? "todo" : "done",
        expanded: state.open === step,
        summary: state.done[step] ?? null,
    }));

export type SetupDone = {
    summary: string;
    site?: Partial<SetupSite> | undefined;
};

export type SetupFormProps = {
    onDone?: ((done: SetupDone) => void) | undefined;
};
