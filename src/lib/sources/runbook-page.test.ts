import { beforeEach, describe, expect, it, vi } from "vitest";
import { RUNBOOK_MARKER_KEY, RUNBOOK_VERSION_MESSAGE } from "../constants";
import { createRunbookPage, isAppAuthored, sourceHashOf } from "./runbook-page";

const calls = vi.hoisted(() => ({
    getPageVersions: vi.fn(),
    getPageProperty: vi.fn(),
    createPageProperty: vi.fn(),
    updatePageProperty: vi.fn(),
    createPage: vi.fn(),
    findPageByTitle: vi.fn(),
    getSpaceId: vi.fn(),
    publishedPage: vi.fn(),
    updatePage: vi.fn(),
}));

vi.mock("./confluence", async (importOriginal) => ({
    ...(await importOriginal<typeof import("./confluence")>()),
    confluenceAs: () => ({}),
    getPageVersions: calls.getPageVersions,
}));
vi.mock("./confluence-properties", () => ({
    getPageProperty: calls.getPageProperty,
    createPageProperty: calls.createPageProperty,
    updatePageProperty: calls.updatePageProperty,
}));
vi.mock("./confluence-write", () => ({
    createPage: calls.createPage,
    findPageByTitle: calls.findPageByTitle,
    getSpaceId: calls.getSpaceId,
    publishedPage: calls.publishedPage,
    updatePage: calls.updatePage,
}));

const BODY = "Check the webhook ack store";
const HASH = sourceHashOf(BODY);
const EXISTING = { id: "77", title: "Runbook: X", version: { number: 2 } };
const PUBLISHED = { pageId: "77", url: "https://site/wiki/spaces/S/pages/77" };

const run = () => createRunbookPage("S", "Runbook: X", BODY);

describe("runbook page", () => {
    beforeEach(() => {
        for (const mock of Object.values(calls)) {
            mock.mockReset();
        }
        calls.getSpaceId.mockResolvedValue("space-1");
        calls.publishedPage.mockResolvedValue(PUBLISHED);
        calls.updatePage.mockResolvedValue(PUBLISHED);
        calls.createPage.mockResolvedValue(PUBLISHED);
    });

    it("hashes the source text deterministically", () => {
        expect(sourceHashOf(BODY)).toBe(HASH);
        expect(sourceHashOf(`${BODY}!`)).not.toBe(HASH);
    });

    it("treats v1 and seed-message versions as app-authored", () => {
        expect(
            isAppAuthored([
                { number: 1, createdAt: "", message: "" },
                { number: 2, createdAt: "", message: RUNBOOK_VERSION_MESSAGE },
            ]),
        ).toBe(true);
        expect(
            isAppAuthored([{ number: 2, createdAt: "", message: "typo fix" }]),
        ).toBe(false);
    });

    it("creates a missing page and marks it with the source hash", async () => {
        calls.findPageByTitle.mockResolvedValue(null);
        expect(await run()).toEqual(PUBLISHED);
        expect(calls.createPageProperty).toHaveBeenCalledWith(
            {},
            "77",
            RUNBOOK_MARKER_KEY,
            { sourceHash: HASH },
        );
    });

    it("adopts an unmarked page written only by seed, without a new version", async () => {
        calls.findPageByTitle.mockResolvedValue(EXISTING);
        calls.getPageProperty.mockResolvedValue(null);
        calls.getPageVersions.mockResolvedValue([
            { number: 1, createdAt: "", message: "" },
            { number: 2, createdAt: "", message: RUNBOOK_VERSION_MESSAGE },
        ]);
        await run();
        expect(calls.createPageProperty).toHaveBeenCalledOnce();
        expect(calls.updatePage).not.toHaveBeenCalled();
    });

    it("leaves an unmarked page a person edited and says so", async () => {
        calls.findPageByTitle.mockResolvedValue(EXISTING);
        calls.getPageProperty.mockResolvedValue(null);
        calls.getPageVersions.mockResolvedValue([
            { number: 2, createdAt: "", message: "" },
        ]);
        await expect(run()).rejects.toThrow(/edited by a person/);
        expect(calls.updatePage).not.toHaveBeenCalled();
        expect(calls.createPageProperty).not.toHaveBeenCalled();
    });

    it("skips the update when the source hash is unchanged", async () => {
        calls.findPageByTitle.mockResolvedValue(EXISTING);
        calls.getPageProperty.mockResolvedValue({
            id: "p1",
            key: RUNBOOK_MARKER_KEY,
            value: { sourceHash: HASH },
            version: { number: 1 },
        });
        await run();
        expect(calls.updatePage).not.toHaveBeenCalled();
        expect(calls.updatePageProperty).not.toHaveBeenCalled();
    });

    it("updates the page and the marker when the source changed", async () => {
        const property = {
            id: "p1",
            key: RUNBOOK_MARKER_KEY,
            value: { sourceHash: "old" },
            version: { number: 1 },
        };
        calls.findPageByTitle.mockResolvedValue(EXISTING);
        calls.getPageProperty.mockResolvedValue(property);
        await run();
        expect(calls.updatePage).toHaveBeenCalledWith({}, EXISTING, {
            title: "Runbook: X",
            storage: `<p>${BODY}</p>`,
            versionMessage: RUNBOOK_VERSION_MESSAGE,
        });
        expect(calls.updatePageProperty).toHaveBeenCalledWith(
            {},
            "77",
            property,
            { sourceHash: HASH },
        );
    });
});
