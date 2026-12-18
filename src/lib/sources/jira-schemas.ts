import { z } from "zod";

export const jiraUserSchema = z
    .object({
        accountId: z.string(),
        displayName: z.string().default(""),
    })
    .nullable()
    .catch(null);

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
