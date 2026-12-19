import { route } from "@forge/api";
import { z } from "zod";
import { SOURCE_STEPS } from "../constants";
import { readJson, type Confluence } from "./confluence";

const propertySchema = z.object({
    id: z.string(),
    key: z.string(),
    value: z.unknown(),
    version: z.object({ number: z.number().int() }),
});

const propertiesSchema = z.object({ results: z.array(propertySchema) });

export type PageProperty = z.infer<typeof propertySchema>;

const JSON_HEADERS = {
    Accept: "application/json",
    "Content-Type": "application/json",
};

export const getPageProperty = async (
    confluence: Confluence,
    pageId: string,
    key: string,
): Promise<PageProperty | null> => {
    const { results } = await readJson(
        await confluence.requestConfluence(
            route`/wiki/api/v2/pages/${pageId}/properties?key=${key}`,
        ),
        propertiesSchema,
        SOURCE_STEPS.getProperty,
    );
    return results.find((property) => property.key === key) ?? null;
};

export const createPageProperty = async (
    confluence: Confluence,
    pageId: string,
    key: string,
    value: unknown,
): Promise<PageProperty> =>
    readJson(
        await confluence.requestConfluence(
            route`/wiki/api/v2/pages/${pageId}/properties`,
            {
                method: "POST",
                headers: JSON_HEADERS,
                body: JSON.stringify({ key, value }),
            },
        ),
        propertySchema,
        SOURCE_STEPS.createProperty,
    );

export const updatePageProperty = async (
    confluence: Confluence,
    pageId: string,
    property: PageProperty,
    value: unknown,
): Promise<PageProperty> =>
    readJson(
        await confluence.requestConfluence(
            route`/wiki/api/v2/pages/${pageId}/properties/${property.id}`,
            {
                method: "PUT",
                headers: JSON_HEADERS,
                body: JSON.stringify({
                    key: property.key,
                    value,
                    version: { number: property.version.number + 1 },
                }),
            },
        ),
        propertySchema,
        SOURCE_STEPS.updateProperty,
    );
