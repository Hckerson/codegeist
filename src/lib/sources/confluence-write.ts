import { route } from "@forge/api";
import { z } from "zod";
import {
    POSTMORTEM_VERSION_MESSAGE,
    SOURCE_STEPS,
    SPACE_NOT_FOUND,
} from "../constants";
import { textToStorage } from "../storage-format";
import { confluenceAs, readJson, type Confluence } from "./confluence";
import { SourceError } from "./jira";

const createdPageSchema = z.object({
    id: z.string(),
    title: z.string(),
    _links: z
        .object({ webui: z.string().optional(), base: z.string().optional() })
        .optional(),
});

const titledPagesSchema = z.object({
    results: z.array(
        z.object({
            id: z.string(),
            title: z.string(),
            version: z.object({ number: z.number().int() }),
        }),
    ),
});

const spacesSchema = z.object({
    results: z.array(z.object({ id: z.string(), key: z.string() })),
});

export type PageDraft = { spaceId: string; title: string; storage: string };

export type PublishedPage = { pageId: string; url: string };

export const getSpaceId = async (
    confluence: Confluence,
    spaceKey: string,
): Promise<string> => {
    const { results } = await readJson(
        await confluence.requestConfluence(
            route`/wiki/api/v2/spaces?keys=${spaceKey}`,
        ),
        spacesSchema,
        SOURCE_STEPS.getSpace,
    );
    const space = results.find((item) => item.key === spaceKey);
    if (!space) {
        throw new SourceError(
            404,
            `${SOURCE_STEPS.getSpace}: ${SPACE_NOT_FOUND}`,
        );
    }
    return space.id;
};

export const createPage = async (
    confluence: Confluence,
    draft: PageDraft,
): Promise<PublishedPage> => {
    const page = await readJson(
        await confluence.requestConfluence(route`/wiki/api/v2/pages`, {
            method: "POST",
            headers: JSON_HEADERS,
            body: JSON.stringify({
                spaceId: draft.spaceId,
                status: "current",
                title: draft.title,
                body: { representation: "storage", value: draft.storage },
            }),
        }),
        createdPageSchema,
        SOURCE_STEPS.createPage,
    );
    return publishedOf(page);
};

const JSON_HEADERS = {
    Accept: "application/json",
    "Content-Type": "application/json",
};

const publishedOf = (
    page: z.infer<typeof createdPageSchema>,
): PublishedPage => ({
    pageId: page.id,
    url: `${page._links?.base ?? ""}${page._links?.webui ?? ""}`,
});

const findPageByTitle = async (
    confluence: Confluence,
    spaceId: string,
    title: string,
) => {
    const { results } = await readJson(
        await confluence.requestConfluence(
            route`/wiki/api/v2/pages?space-id=${spaceId}&title=${title}&status=current`,
        ),
        titledPagesSchema,
        SOURCE_STEPS.findPage,
    );
    return results.find((page) => page.title === title) ?? null;
};

export const upsertPage = async (
    confluence: Confluence,
    draft: PageDraft,
): Promise<PublishedPage> => {
    const existing = await findPageByTitle(
        confluence,
        draft.spaceId,
        draft.title,
    );
    if (!existing) {
        return createPage(confluence, draft);
    }
    const page = await readJson(
        await confluence.requestConfluence(
            route`/wiki/api/v2/pages/${existing.id}`,
            {
                method: "PUT",
                headers: JSON_HEADERS,
                body: JSON.stringify({
                    id: existing.id,
                    status: "current",
                    title: draft.title,
                    body: { representation: "storage", value: draft.storage },
                    version: {
                        number: existing.version.number + 1,
                        message: POSTMORTEM_VERSION_MESSAGE,
                    },
                }),
            },
        ),
        createdPageSchema,
        SOURCE_STEPS.updatePage,
    );
    return publishedOf(page);
};

export const createRunbookPage = async (
    spaceKey: string,
    title: string,
    body: string,
    accountId?: string,
): Promise<PublishedPage> => {
    const confluence = confluenceAs(accountId);
    return createPage(confluence, {
        spaceId: await getSpaceId(confluence, spaceKey),
        title,
        storage: textToStorage(body),
    });
};
