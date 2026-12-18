import { RuleTester } from "@typescript-eslint/rule-tester";
import { afterAll, describe, it } from "vitest";
import { validatedResolver } from "./validated-resolver";

RuleTester.afterAll = afterAll;
RuleTester.describe = describe;
RuleTester.it = it;
RuleTester.itOnly = it.only;

const ruleTester = new RuleTester();

ruleTester.run("validated-resolver", validatedResolver, {
    valid: [
        {
            name: "a resolver registered through the helper for the same key",
            code: `resolver.define(ACTION_KEYS.health, defineResolver(ACTION_KEYS.health, getHealth));`,
        },
        {
            name: "an unrelated define call with one argument",
            code: `customElements.define(tag);`,
        },
        {
            name: "a custom helper name",
            options: [{ helper: "validated" }],
            code: `resolver.define("health", validated("health", getHealth));`,
        },
    ],
    invalid: [
        {
            name: "a bare handler",
            code: `resolver.define(ACTION_KEYS.health, () => getHealth());`,
            errors: [{ messageId: "unvalidated" }],
        },
        {
            name: "a handler reference",
            code: `resolver.define("health", getHealth);`,
            errors: [{ messageId: "unvalidated" }],
        },
        {
            name: "the helper bound to a different action",
            code: `resolver.define(ACTION_KEYS.health, defineResolver(ACTION_KEYS.issues, getHealth));`,
            errors: [{ messageId: "mismatched" }],
        },
    ],
});
