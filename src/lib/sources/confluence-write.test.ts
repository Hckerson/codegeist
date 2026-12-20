import { describe, expect, it, vi } from "vitest";
import { PAGE_LINK_MISSING } from "../constants";
import type { Confluence } from "./confluence";
import { createPage, publishedPage } from "./confluence-write";

vi.mock("@forge/api", () => ({
    asUser: vi.fn(),
    route: (strings: TemplateStringsArray, ...values: unknown[]) =>
        strings.reduce(
            (out, part, i) => `${out}${part}${String(values[i] ?? "")}`,
            "",
        ),
}));

const reply = (body: unknown) => ({
    ok: true,
    status: 200,
    statusText: "OK",
    json: () => Promise.resolve(body),
});

const confluenceWith = (...bodies: unknown[]) => {
    const requestConfluence = vi.fn();
    for (const body of bodies)
        requestConfluence.mockResolvedValueOnce(reply(body));
    return {
        confluence: { requestConfluence } as unknown as Confluence,
        requestConfluence,
    };
};

const BASE = "https://acme.atlassian.net/wiki";
const WEBUI = "/spaces/OPS/pages/42/Postmortem";

describe("published page links", () => {
    it("joins the page's own base and web path", async () => {
        const { confluence, requestConfluence } = confluenceWith({
            id: "42",
            title: "Postmortem",
            _links: { base: BASE, webui: WEBUI },
        });
        await expect(publishedPage(confluence, "42")).resolves.toEqual({
            pageId: "42",
            url: `${BASE}${WEBUI}`,
        });
        expect(requestConfluence).toHaveBeenCalledTimes(1);
    });

    it("asks Confluence for the site base when the page omits it", async () => {
        const { confluence, requestConfluence } = confluenceWith(
            { id: "42", title: "Postmortem", _links: { webui: WEBUI } },
            { results: [], _links: { base: BASE } },
        );
        await expect(
            createPage(confluence, {
                spaceId: "1",
                title: "Postmortem",
                storage: "<p/>",
            }),
        ).resolves.toEqual({ pageId: "42", url: `${BASE}${WEBUI}` });
        expect(String(requestConfluence.mock.calls[1]?.[0])).toContain(
            "/wiki/api/v2/spaces?limit=1",
        );
    });

    it("refuses to hand back a relative link", async () => {
        const { confluence } = confluenceWith(
            { id: "42", title: "Postmortem", _links: { webui: WEBUI } },
            { results: [] },
        );
        await expect(publishedPage(confluence, "42")).rejects.toThrow(
            PAGE_LINK_MISSING,
        );
    });

    it("refuses a page with no web path at all", async () => {
        const { confluence, requestConfluence } = confluenceWith({
            id: "42",
            title: "Postmortem",
        });
        await expect(publishedPage(confluence, "42")).rejects.toThrow(
            PAGE_LINK_MISSING,
        );
        expect(requestConfluence).toHaveBeenCalledTimes(1);
    });
});
