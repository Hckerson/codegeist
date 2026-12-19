import { createHash } from "node:crypto";
import { z } from "zod";
import {
    RUNBOOK_EDITED_BY_PERSON,
    RUNBOOK_MARKER_KEY,
    RUNBOOK_VERSION_MESSAGE,
} from "../constants";
import { textToStorage } from "../storage-format";
import { confluenceAs, getPageVersions, type PageVersion } from "./confluence";
import {
    createPageProperty,
    getPageProperty,
    updatePageProperty,
} from "./confluence-properties";
import {
    createPage,
    findPageByTitle,
    getSpaceId,
    publishedPage,
    updatePage,
    type PublishedPage,
} from "./confluence-write";
import { SourceError } from "./jira";

const markerSchema = z.object({ sourceHash: z.string() });

export const sourceHashOf = (body: string): string =>
    createHash("sha256").update(body).digest("hex");

export const isAppAuthored = (versions: readonly PageVersion[]): boolean =>
    versions.every(
        (version) =>
            version.number === 1 || version.message === RUNBOOK_VERSION_MESSAGE,
    );

export const createRunbookPage = async (
    spaceKey: string,
    title: string,
    body: string,
): Promise<PublishedPage> => {
    const confluence = confluenceAs();
    const spaceId = await getSpaceId(confluence, spaceKey);
    const marker = { sourceHash: sourceHashOf(body) };
    const existing = await findPageByTitle(confluence, spaceId, title);
    if (!existing) {
        const page = await createPage(confluence, {
            spaceId,
            title,
            storage: textToStorage(body),
        });
        await createPageProperty(
            confluence,
            page.pageId,
            RUNBOOK_MARKER_KEY,
            marker,
        );
        return page;
    }
    const property = await getPageProperty(
        confluence,
        existing.id,
        RUNBOOK_MARKER_KEY,
    );
    if (!property) {
        if (!isAppAuthored(await getPageVersions(confluence, existing.id))) {
            throw new SourceError(409, `${title}: ${RUNBOOK_EDITED_BY_PERSON}`);
        }
        await createPageProperty(
            confluence,
            existing.id,
            RUNBOOK_MARKER_KEY,
            marker,
        );
        return publishedPage(confluence, existing.id);
    }
    const stored = markerSchema.safeParse(property.value);
    if (stored.success && stored.data.sourceHash === marker.sourceHash) {
        return publishedPage(confluence, existing.id);
    }
    const page = await updatePage(confluence, existing, {
        title,
        storage: textToStorage(body),
        versionMessage: RUNBOOK_VERSION_MESSAGE,
    });
    await updatePageProperty(confluence, existing.id, property, marker);
    return page;
};
