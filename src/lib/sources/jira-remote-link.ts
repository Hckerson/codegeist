import { route } from "@forge/api";
import { z } from "zod";
import { POSTMORTEM_LINK, SOURCE_STEPS } from "../constants";
import { SourceError, type jiraAs } from "./jira";

type Jira = ReturnType<typeof jiraAs>;

const createdLinkSchema = z.object({ id: z.number() });

export type RemoteLinkInput = {
    globalId: string;
    url: string;
    title: string;
};

export const addRemoteLink = async (
    jira: Jira,
    issueKey: string,
    link: RemoteLinkInput,
): Promise<number> => {
    const response = await jira.requestJira(
        route`/rest/api/3/issue/${issueKey}/remotelink`,
        {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                globalId: link.globalId,
                relationship: POSTMORTEM_LINK.relationship,
                object: { url: link.url, title: link.title },
            }),
        },
    );
    if (!response.ok) {
        throw new SourceError(
            response.status,
            `${SOURCE_STEPS.addRemoteLink}: ${response.statusText || response.status}`,
        );
    }
    return createdLinkSchema.parse(await response.json()).id;
};
