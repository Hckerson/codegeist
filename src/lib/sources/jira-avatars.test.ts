import { beforeEach, describe, expect, it, vi } from "vitest";
import { getAvatars, jiraAs, SourceError } from "./jira";

const forge = vi.hoisted(() => ({ requestJira: vi.fn() }));

vi.mock("@forge/api", () => ({
    asUser: () => forge,
    route: (strings: TemplateStringsArray, ...values: unknown[]) =>
        strings.reduce(
            (path, part, index) =>
                `${path}${part}${String(values[index] ?? "")}`,
            "",
        ),
}));

const reply = (body: unknown, ok = true) => ({
    ok,
    status: ok ? 200 : 403,
    statusText: ok ? "OK" : "Forbidden",
    json: () => Promise.resolve(body),
});

describe("getAvatars", () => {
    beforeEach(() => forge.requestJira.mockReset());

    it("makes no request when there is nobody to look up", async () => {
        await expect(getAvatars(jiraAs(), [])).resolves.toEqual({});
        expect(forge.requestJira).not.toHaveBeenCalled();
    });

    it("asks once for each distinct account and keeps the 32px avatar", async () => {
        forge.requestJira.mockResolvedValue(
            reply({
                values: [
                    {
                        accountId: "a1",
                        avatarUrls: { "32x32": "https://x/a1-32" },
                    },
                    {
                        accountId: "a2",
                        avatarUrls: { "16x16": "https://x/a2-16" },
                    },
                    { accountId: "a3" },
                ],
            }),
        );

        await expect(
            getAvatars(jiraAs(), ["a1", "a2", "a1", "a3"]),
        ).resolves.toEqual({ a1: "https://x/a1-32" });
        const [path] = forge.requestJira.mock.calls[0] as [string];
        expect(path).toBe(
            "/rest/api/3/user/bulk?maxResults=3&accountId=a1&accountId=a2&accountId=a3",
        );
    });

    it("reports a failed lookup with its step", async () => {
        forge.requestJira.mockResolvedValue(reply({}, false));

        await expect(getAvatars(jiraAs(), ["a1"])).rejects.toEqual(
            new SourceError(403, "GET /rest/api/3/user/bulk: Forbidden"),
        );
    });
});
