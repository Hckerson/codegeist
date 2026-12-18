import {
    AST_NODE_TYPES,
    ESLintUtils,
    type TSESTree,
} from "@typescript-eslint/utils";

type Options = [{ helper: string }];
type MessageIds = "unvalidated" | "mismatched";

const isDefineCall = (node: TSESTree.CallExpression): boolean =>
    node.callee.type === AST_NODE_TYPES.MemberExpression &&
    node.callee.property.type === AST_NODE_TYPES.Identifier &&
    node.callee.property.name === "define";

export const validatedResolver = ESLintUtils.RuleCreator.withoutDocs<
    Options,
    MessageIds
>({
    meta: {
        type: "problem",
        docs: {
            description:
                "Every Forge resolver is registered through the payload-validating helper for the same action.",
        },
        messages: {
            unvalidated:
                "Register the resolver as resolver.define(key, {{helper}}(key, handler)) so its payload is validated against shared/actions.ts.",
            mismatched:
                "The action passed to {{helper}} must be the same key the resolver is defined under.",
        },
        schema: [
            {
                type: "object",
                properties: { helper: { type: "string" } },
                additionalProperties: false,
            },
        ],
    },
    defaultOptions: [{ helper: "defineResolver" }],
    create(context, [{ helper }]) {
        const { sourceCode } = context;
        return {
            CallExpression(node) {
                if (!isDefineCall(node) || node.arguments.length < 2) {
                    return;
                }

                const [key, handler] = node.arguments;
                if (
                    !key ||
                    !handler ||
                    handler.type !== AST_NODE_TYPES.CallExpression ||
                    handler.callee.type !== AST_NODE_TYPES.Identifier ||
                    handler.callee.name !== helper
                ) {
                    context.report({
                        node,
                        messageId: "unvalidated",
                        data: { helper },
                    });
                    return;
                }

                const [action] = handler.arguments;
                if (
                    !action ||
                    sourceCode.getText(action) !== sourceCode.getText(key)
                ) {
                    context.report({
                        node: handler,
                        messageId: "mismatched",
                        data: { helper },
                    });
                }
            },
        };
    },
});
