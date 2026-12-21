import { useMutation } from "@tanstack/react-query";
import { forgeClient } from "@/lib/forge-client";

export const useOpenIssue = () =>
    useMutation({
        mutationFn: (issueKey: string) => forgeClient.openIssue(issueKey),
    });
