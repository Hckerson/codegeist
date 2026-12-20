import { asUser, route } from "@forge/api";
import { z } from "zod";
import {
    CONFLUENCE_PAGE_ID,
    RUNBOOK_VERSION_MESSAGE,
    SOURCE_STEPS,
} from "../constants";
import { SourceError } from "./jira";

const versionsSchema = z.object({
    results: z.array(
        z.object({
            number: z.number(),
            createdAt: z.string(),
            message: z.string().default(""),
            authorId: z.string().nullable().optional(),
        }),
    ),
});

const pageSchema = z.object({
    id: z.string(),
    title: z.string(),
    _links: z.object({ webui: z.string().optional() }).optional(),
});

export type PageVersion = z.infer<typeof versionsSchema>["results"][number];
export type ConfluencePage = z.infer<typeof pageSchema>;

export type Confluence = ReturnType<typeof asUser>;

export const isSeedVersion = (version: PageVersion): boolean =>
    version.message === RUNBOOK_VERSION_MESSAGE;

export const confluenceAs = (accountId?: string): Confluence =>
    asUser(accountId);

export const pageIdFromUrl = (url: string): string | null =>
    CONFLUENCE_PAGE_ID.exec(url)?.[1] ?? null;

export const readJson = async <T>(
    response: Awaited<ReturnType<Confluence["requestConfluence"]>>,
    schema: z.ZodType<T>,
    step: string,
): Promise<T> => {
    if (!response.ok) {
        throw new SourceError(
            response.status,
            `${step}: ${response.statusText || response.status}`,
        );
    }
    return schema.parse(await response.json());
};

export const getPage = async (
    confluence: Confluence,
    pageId: string,
): Promise<ConfluencePage> =>
    readJson(
        await confluence.requestConfluence(route`/wiki/api/v2/pages/${pageId}`),
        pageSchema,
        SOURCE_STEPS.getPage,
    );

export const getPageVersions = async (
    confluence: Confluence,
    pageId: string,
): Promise<PageVersion[]> =>
    (
        await readJson(
            await confluence.requestConfluence(
                route`/wiki/api/v2/pages/${pageId}/versions?limit=50`,
            ),
            versionsSchema,
            SOURCE_STEPS.getPageVersions,
        )
    ).results;
