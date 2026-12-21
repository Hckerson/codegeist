import { describe, expect, it } from "vitest";
import { pagePath, parsePagePath } from "@/lib/routing/page-path";

describe("page path", () => {
    it("reads a tab and an issue key", () => {
        expect(parsePagePath("/replay/PAY-142")).toEqual({
            tab: "replay",
            issueKey: "PAY-142",
        });
    });

    it("falls back to the replay tab with no issue", () => {
        expect(parsePagePath("")).toEqual({ tab: "replay", issueKey: null });
        expect(parsePagePath("/nope/bad key")).toEqual({
            tab: "replay",
            issueKey: null,
        });
    });

    it("round-trips", () => {
        expect(pagePath({ tab: "drill", issueKey: "PAY-7" })).toBe(
            "/drill/PAY-7",
        );
        expect(pagePath({ tab: "setup", issueKey: null })).toBe("/setup");
        expect(
            parsePagePath(pagePath({ tab: "incidents", issueKey: null })),
        ).toEqual({ tab: "incidents", issueKey: null });
    });

    it("reads and writes a setup step, ignoring unknown ones", () => {
        expect(parsePagePath("/setup/stage")).toEqual({
            tab: "setup",
            issueKey: null,
            step: "stage",
        });
        expect(parsePagePath("/setup/foo")).toEqual({
            tab: "setup",
            issueKey: null,
            step: null,
        });
        expect(pagePath({ tab: "setup", issueKey: null, step: "stage" })).toBe(
            "/setup/stage",
        );
    });
});
