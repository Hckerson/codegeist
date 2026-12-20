import { route } from "@forge/api";
import { z } from "zod";
import { PAGE_LINK_MISSING, SOURCE_STEPS, SPACE_NOT_FOUND } from "../constants";
import { readJson, type Confluence } from "./confluence";
import { SourceError } from "./jira";

const writtenPageSchema = z.object({
    id: z.string(),
    title: z.string(),
    _links: z
        .object({ webui: z.string().optional(), base: z.string().optional() })
        .optional(),
});

const pageHeadSchema = z.object({
    id: z.string(),
    title: z.string(),
    version: z.object({ number: z.number().int() }),
});

const titledPagesSchema = z.object({ results: z.array(pageHeadSchema) });

const spacesSchema = z.object({
    results: z.array(z.object({ id: z.string(), key: z.string() })),
});

export type PageHead = z.infer<typeof pageHeadSchema>;

export type PageDraft = { spaceId: string; title: string; storage: string };

export type PageRevision = {
    title: string;
    storage: string;
    versionMessage: string;
};

export type PublishedPage = { pageId: string; url: string };

const JSON_HEADERS = {
    Accept: "application/json",
    "Content-Type": "application/json",
};

const linkBaseSchema = z.object({
    _links: z.object({ base: z.string().optional() }).optional(),
});

const siteBase = async (confluence: Confluence): Promise<string | null> => {
    const { _links } = await readJson(
        await confluence.requestConfluence(route`/wiki/api/v2/spaces?limit=1`),
        linkBaseSchema,
        SOURCE_STEPS.getSiteBase,
    );
    return _links?.base ?? null;
};

const publishedOf = async (
    confluence: Confluence,
    page: z.infer<typeof writtenPageSchema>,
    step: string,
): Promise<PublishedPage> => {
    const webui = page._links?.webui;
    const base =
        page._links?.base ?? (webui ? await siteBase(confluence) : null);
    const url = base && webui ? `${base}${webui}` : null;
    if (!url || !URL.canParse(url)) {
        throw new SourceError(502, `${step}: ${PAGE_LINK_MISSING}`);
    }
    return { pageId: page.id, url };
};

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

export const getPageHead = async (
    confluence: Confluence,
    pageId: string,
): Promise<PageHead> =>
    readJson(
        await confluence.requestConfluence(route`/wiki/api/v2/pages/${pageId}`),
        pageHeadSchema,
        SOURCE_STEPS.getPage,
    );

export const findPageByTitle = async (
    confluence: Confluence,
    spaceId: string,
    title: string,
): Promise<PageHead | null> => {
    const { results } = await readJson(
        await confluence.requestConfluence(
            route`/wiki/api/v2/pages?space-id=${spaceId}&title=${title}&status=current`,
        ),
        titledPagesSchema,
        SOURCE_STEPS.findPage,
    );
    return results.find((page) => page.title === title) ?? null;
};

export const createPage = async (
    confluence: Confluence,
    draft: PageDraft,
): Promise<PublishedPage> =>
    publishedOf(
        confluence,
        await readJson(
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
            writtenPageSchema,
            SOURCE_STEPS.createPage,
        ),
        SOURCE_STEPS.createPage,
    );

export const updatePage = async (
    confluence: Confluence,
    current: PageHead,
    revision: PageRevision,
): Promise<PublishedPage> =>
    publishedOf(
        confluence,
        await readJson(
            await confluence.requestConfluence(
                route`/wiki/api/v2/pages/${current.id}`,
                {
                    method: "PUT",
                    headers: JSON_HEADERS,
                    body: JSON.stringify({
                        id: current.id,
                        status: "current",
                        title: revision.title,
                        body: {
                            representation: "storage",
                            value: revision.storage,
                        },
                        version: {
                            number: current.version.number + 1,
                            message: revision.versionMessage,
                        },
                    }),
                },
            ),
            writtenPageSchema,
            SOURCE_STEPS.updatePage,
        ),
        SOURCE_STEPS.updatePage,
    );

export const publishedPage = async (
    confluence: Confluence,
    pageId: string,
): Promise<PublishedPage> =>
    publishedOf(
        confluence,
        await readJson(
            await confluence.requestConfluence(
                route`/wiki/api/v2/pages/${pageId}`,
            ),
            writtenPageSchema,
            SOURCE_STEPS.getPage,
        ),
        SOURCE_STEPS.getPage,
    );
