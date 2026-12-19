import { describe, expect, it } from "vitest";
import { issueFieldsSchema } from "./jira-schemas";

const fields = (status: unknown) =>
    issueFieldsSchema.parse({ created: "2026-12-19T09:00:00.000Z", status });

describe("issueFieldsSchema status", () => {
    it("keeps the status name and category", () => {
        expect(
            fields({
                name: "In Progress",
                statusCategory: { key: "indeterminate" },
            }).status,
        ).toEqual({ name: "In Progress", category: "indeterminate" });
    });

    it("reads Jira's undefined category as new", () => {
        expect(
            fields({ name: "Triage", statusCategory: { key: "undefined" } })
                .status,
        ).toEqual({ name: "Triage", category: "new" });
    });

    it("turns a malformed status into null instead of failing the issue", () => {
        expect(fields({ id: "1" }).status).toBeNull();
    });

    it("leaves a missing status undefined", () => {
        expect(fields(undefined).status).toBeUndefined();
    });
});
