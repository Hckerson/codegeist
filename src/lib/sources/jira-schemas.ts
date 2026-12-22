import { z } from "zod";
import { INCIDENT_STATUS_CATEGORIES } from "../../../shared/replay";

export const jiraUserSchema = z
    .object({
        accountId: z.string(),
        displayName: z.string().default(""),
    })
    .nullable()
    .catch(null);

export const userAvatarsPageSchema = z.object({
    values: z.array(
        z.object({
            accountId: z.string(),
            displayName: z.string().optional(),
            avatarUrls: z.record(z.string(), z.string()).optional(),
        }),
    ),
});

export const issueFieldsSchema = z.object({
    summary: z.string().default(""),
    description: z.unknown().optional(),
    created: z.string(),
    resolutiondate: z.string().nullable().optional(),
    reporter: jiraUserSchema.optional(),
    components: z
        .array(z.object({ name: z.string() }))
        .optional()
        .default([]),
    labels: z.array(z.string()).optional().default([]),
    status: z
        .object({
            name: z.string(),
            statusCategory: z.object({
                key: z
                    .enum(INCIDENT_STATUS_CATEGORIES)
                    .catch(INCIDENT_STATUS_CATEGORIES[0]),
            }),
        })
        .transform(({ name, statusCategory }) => ({
            name,
            category: statusCategory.key,
        }))
        .nullable()
        .optional()
        .catch(null),
});

export const issueSchema = z.object({
    id: z.string(),
    key: z.string(),
    fields: issueFieldsSchema,
});

export const changelogPageSchema = z.object({
    startAt: z.number().default(0),
    maxResults: z.number().default(0),
    total: z.number().default(0),
    isLast: z.boolean().optional(),
    values: z.array(
        z.object({
            id: z.string(),
            created: z.string(),
            author: jiraUserSchema.optional(),
            items: z.array(
                z.object({
                    field: z.string(),
                    fromString: z.string().nullable().optional(),
                    toString: z.string().nullable().optional(),
                }),
            ),
        }),
    ),
});

export const commentPageSchema = z.object({
    startAt: z.number().default(0),
    total: z.number().default(0),
    comments: z.array(
        z.object({
            id: z.string(),
            created: z.string(),
            author: jiraUserSchema.optional(),
            body: z.unknown().optional(),
        }),
    ),
});

export const searchPageSchema = z.object({
    issues: z.array(issueSchema).default([]),
    nextPageToken: z.string().nullable().optional(),
    isLast: z.boolean().optional(),
});

export const remoteLinksSchema = z.array(
    z.object({
        id: z.number(),
        globalId: z.string().optional(),
        relationship: z.string().optional(),
        object: z.object({ url: z.string(), title: z.string().default("") }),
    }),
);

export type JiraUser = z.infer<typeof jiraUserSchema>;
export type JiraIssue = z.infer<typeof issueSchema>;
export type ChangelogEntry = z.infer<
    typeof changelogPageSchema
>["values"][number];
export type JiraComment = z.infer<typeof commentPageSchema>["comments"][number];
export type RemoteLink = z.infer<typeof remoteLinksSchema>[number];
