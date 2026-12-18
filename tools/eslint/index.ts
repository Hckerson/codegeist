import type { TSESLint } from "@typescript-eslint/utils";
import { apiAccessBoundary } from "./rules/api-access-boundary.ts";
import { domainTypesInLib } from "./rules/domain-types-in-lib.ts";
import { noComments } from "./rules/no-comments.ts";
import { oneComponentPerFile } from "./rules/one-component-per-file.ts";
import { validatedResolver } from "./rules/validated-resolver.ts";

export const starter: TSESLint.FlatConfig.Plugin = {
    meta: { name: "eslint-plugin-starter", version: "0.1.0" },
    rules: {
        "api-access-boundary": apiAccessBoundary,
        "domain-types-in-lib": domainTypesInLib,
        "no-comments": noComments,
        "one-component-per-file": oneComponentPerFile,
        "validated-resolver": validatedResolver,
    },
};

export default starter;
