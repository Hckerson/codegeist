import { describe, expect, it } from "vitest";
import {
    checklistReducer,
    INITIAL_CHECKLIST,
    stepRows,
    type ChecklistState,
} from "@/lib/setup/checklist";

const complete = (
    state: ChecklistState,
    step: "seed" | "stage" | "antibody" | "postmortem",
    site?: { projectKey?: string; spaceKey?: string },
) =>
    checklistReducer(state, {
        type: "complete",
        step,
        summary: `${step} ok`,
        site,
    });

describe("setup checklist", () => {
    it("starts with step 1 open and nothing done", () => {
        expect(stepRows(INITIAL_CHECKLIST)).toEqual([
            {
                step: "seed",
                number: 1,
                status: "todo",
                expanded: true,
                summary: null,
            },
            {
                step: "stage",
                number: 2,
                status: "todo",
                expanded: false,
                summary: null,
            },
            {
                step: "antibody",
                number: 3,
                status: "todo",
                expanded: false,
                summary: null,
            },
            {
                step: "postmortem",
                number: 4,
                status: "todo",
                expanded: false,
                summary: null,
            },
        ]);
    });

    it("collapses a finished step to its summary and opens the next", () => {
        const state = complete(INITIAL_CHECKLIST, "seed");
        const [seed, stage] = stepRows(state);
        expect(seed).toMatchObject({
            status: "done",
            expanded: false,
            summary: "seed ok",
        });
        expect(stage).toMatchObject({ status: "todo", expanded: true });
    });

    it("skips steps already done and wraps to earlier open ones", () => {
        let state = checklistReducer(INITIAL_CHECKLIST, {
            type: "open",
            step: "antibody",
        });
        state = complete(state, "antibody");
        expect(state.open).toBe("postmortem");
        state = complete(state, "postmortem");
        expect(state.open).toBe("seed");
    });

    it("opens nothing once every step is done", () => {
        const state = ["seed", "stage", "antibody", "postmortem"].reduce(
            (acc, step) => complete(acc, step as "seed"),
            INITIAL_CHECKLIST,
        );
        expect(state.open).toBeNull();
        expect(stepRows(state).every((row) => row.status === "done")).toBe(
            true,
        );
    });

    it("reopens a done step for Run again and keeps its summary", () => {
        const state = checklistReducer(complete(INITIAL_CHECKLIST, "seed"), {
            type: "open",
            step: "seed",
        });
        expect(stepRows(state)[0]).toMatchObject({
            status: "done",
            expanded: true,
            summary: "seed ok",
        });
    });

    it("remembers the site from the forms and ignores blanks", () => {
        let state = complete(INITIAL_CHECKLIST, "seed", {
            projectKey: "KAN",
            spaceKey: "OPS",
        });
        state = complete(state, "stage", { projectKey: "  " });
        state = complete(state, "postmortem", { spaceKey: "DOCS" });
        expect(state.site).toEqual({ projectKey: "KAN", spaceKey: "DOCS" });
    });
});
