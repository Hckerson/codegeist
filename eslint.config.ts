import { defineConfig, globalIgnores } from "eslint/config";
import tseslint, { type ConfigArray } from "typescript-eslint";
import { starter } from "./tools/eslint/index.ts";

const TRANSPORT_MODULE = "@/lib/forge-client";
const MAX_FILE_LINES = 200;

const FRONTEND_VIEWS = [
    "frontend/src/app.tsx",
    "frontend/src/components/**/*.{ts,tsx}",
];
const FRONTEND_SOURCE = ["frontend/src/**/*.{ts,tsx}"];
const BACKEND_SOURCE = ["src/**/*.ts"];
const SHARED_SOURCE = ["shared/**/*.ts"];
const SOURCE = [...BACKEND_SOURCE, ...SHARED_SOURCE, ...FRONTEND_SOURCE];
const COMPONENTS = ["frontend/src/components/**/*.tsx"];
const PRIMITIVES = ["frontend/src/components/ui/**/*.tsx"];
const TESTS = ["**/*.test.ts"];

type RestrictedPath = { name: string; importNames?: string[]; message: string };

type RestrictedImports = [
    "error",
    {
        paths: RestrictedPath[];
        patterns: { group: string[]; message: string }[];
    },
];

const ID_SOURCE =
    "IDs come from crypto.randomUUID(); never uuid, nanoid or Date.now().";

const DATE_NOW =
    "CallExpression[callee.object.name='Date'][callee.property.name='now']";

const ID_SYNTAX = [
    `TemplateLiteral > ${DATE_NOW}`,
    `CallExpression[callee.name='String'] > ${DATE_NOW}`,
    `MemberExpression[property.name='toString'] > ${DATE_NOW}`,
    `Property[key.name=/^id$|Id$/] > ${DATE_NOW}`,
].map((selector) => ({ selector, message: ID_SOURCE }));

const classStrings = (pattern: string, message: string) => [
    { selector: `Literal[value=${pattern}]`, message },
    { selector: `TemplateElement[value.raw=${pattern}]`, message },
];

const UI_SYNTAX = [
    ...classStrings(
        "/(^|\\s|:)transition-all(\\s|$)/",
        "Name the transitioned properties and take duration and easing from tokens.",
    ),
    ...classStrings(
        "/(^|\\s|:)duration-\\d+(\\s|$)/",
        "Durations come from motion tokens, never a literal duration class.",
    ),
    ...classStrings(
        "/^(?!.*focus-visible:).*(^|\\s)focus:outline-none(\\s|$)/",
        "Removing the outline needs a designed focus-visible replacement.",
    ),
    ...[
        "JSXAttribute[name.name='aria-expanded'][value=null]",
        "JSXAttribute[name.name='aria-expanded'] > Literal",
        "JSXAttribute[name.name='aria-expanded'] > JSXExpressionContainer > Literal",
    ].map((selector) => ({
        selector,
        message:
            "Bind aria-expanded to the open state; a literal value announces the wrong state.",
    })),
    {
        selector:
            "CallExpression[callee.object.name='window'][callee.property.name=/^(confirm|alert|prompt)$/]",
        message:
            "Use the dialog primitive with a consequence-first confirm, not a browser dialog.",
    },
];

const TOKENS = "frontend/src/styles/tokens.css";

const VIEW_SYNTAX = [
    ...classStrings(
        "/(^|\\s|:)[a-z-]+-\\[(#|rgba?\\(|hsla?\\(|oklch\\(|oklab\\(|color-mix\\()/",
        `Colours come from ${TOKENS}; an arbitrary colour is a value nobody named.`,
    ),
    ...classStrings(
        "/(^|\\s|:)-?(p|px|py|ps|pe|pt|pr|pb|pl|m|mx|my|ms|me|mt|mr|mb|ml|gap|gap-x|gap-y|space-x|space-y)-\\[-?[0-9.]/",
        `Spacing comes from the scale in ${TOKENS}; an arbitrary value is off the scale.`,
    ),
    ...classStrings(
        "/(^|\\s|:)-?(text|leading|tracking)-\\[-?[0-9.]/",
        `Type sizes come from the type scale in ${TOKENS}; an arbitrary size is off the scale.`,
    ),
    ...[
        "Literal[value=/^#[0-9a-fA-F]{3,8}$/]",
        "Literal[value=/^(rgba?|hsla?|oklch|oklab)\\(/]",
    ].map((selector) => ({
        selector,
        message: `Colours come from ${TOKENS}, never a literal in a view.`,
    })),
    ...["JSXText[value=/—/]", "JSXAttribute > Literal[value=/—/]"].map(
        (selector) => ({
            selector,
            message: "No em dashes in visible copy.",
        }),
    ),
];

const DEEP_RELATIVE = {
    group: ["../*", "../**"],
    message:
        "Import through the '@/' alias. Deep-relative paths break when a file moves.",
};

const LIB_ABOVE_COMPONENTS = {
    group: ["@/components/*", "@/components/**"],
    message:
        "lib/ sits below components/. Move the shared type to lib/types or the value to lib/constants.",
};

const PRIMITIVE_BASE = {
    group: [
        "radix-ui",
        "@radix-ui/*",
        "react-aria",
        "react-aria-components",
        "@react-aria/*",
    ],
    message:
        "Primitives are built on Base UI (@base-ui/react). Add them with the shadcn CLI.",
};

const CLASS_JOIN = {
    group: ["clsx", "classnames"],
    message:
        "Join classes with cn from @/lib/utils/cn; it is tailwind-merge alone (docs/stack.md).",
};

const LOST_ON_MERIT = {
    group: [
        "tailwind-variants",
        "cva",
        "@ariakit/*",
        "@ark-ui/*",
        "swr",
        "valibot",
        "arktype",
        "axios",
    ],
    message:
        "This package lost on merit to the one docs/stack.md records for the same job. Use that, or rank it again through stackcraft.",
};

const BANNED_ICON_SETS = {
    group: [
        "@iconify-json/tabler",
        "@iconify-json/ri",
        "@iconify-json/mingcute",
        "@iconify-json/material-symbols",
        "@iconify-json/radix-icons",
    ],
    message:
        "This icon set is banned (docs/source-ledger.md, or Radix Icons by the primitive base); Iconify does not bring it back.",
};

const LEDGER_BANS = {
    group: [
        "@tabler/*",
        "@mingcute/react",
        "@remixicon/*",
        "@mantine/*",
        "@park-ui/*",
        "@localmode/*",
    ],
    message:
        "This source is permanently banned (docs/source-ledger.md). Pick another through ui-sources or stackcraft.",
};

const restrictedImports = (
    paths: RestrictedPath[] = [],
    patterns = [DEEP_RELATIVE],
): RestrictedImports => [
    "error",
    {
        paths: [
            { name: "uuid", message: ID_SOURCE },
            { name: "nanoid", message: ID_SOURCE },
            {
                name: "@forge/ui",
                message:
                    "@forge/ui is deprecated. Use Custom UI (@forge/bridge) or @forge/react.",
            },
            ...paths,
        ],
        patterns: [
            PRIMITIVE_BASE,
            CLASS_JOIN,
            LOST_ON_MERIT,
            BANNED_ICON_SETS,
            LEDGER_BANS,
            ...patterns,
        ],
    },
];

const starterConfig: ConfigArray = [
    ...tseslint.configs.recommended,
    {
        plugins: { starter },
        rules: { "starter/no-comments": "error" },
    },
    {
        files: SOURCE,
        rules: {
            "max-lines": [
                "error",
                {
                    max: MAX_FILE_LINES,
                    skipBlankLines: false,
                    skipComments: false,
                },
            ],
            "no-console": "error",
            "@typescript-eslint/no-explicit-any": "error",
            "no-restricted-syntax": ["error", ...ID_SYNTAX],
        },
    },
    {
        files: BACKEND_SOURCE,
        rules: {
            "no-restricted-imports": restrictedImports([], []),
            "starter/validated-resolver": "error",
        },
    },
    {
        files: FRONTEND_SOURCE,
        rules: {
            "starter/api-access-boundary": [
                "error",
                {
                    clientModules: [TRANSPORT_MODULE],
                    hooksDir: "frontend/src/lib/hooks",
                },
            ],
            "no-restricted-imports": restrictedImports(),
            "no-restricted-syntax": ["error", ...ID_SYNTAX, ...UI_SYNTAX],
        },
    },
    {
        files: FRONTEND_VIEWS,
        rules: {
            "starter/domain-types-in-lib": "error",
            "no-restricted-imports": restrictedImports([
                {
                    name: TRANSPORT_MODULE,
                    message:
                        "Components consume hooks. Import a use-<resource> hook from @/lib/hooks instead.",
                },
            ]),
            "no-restricted-syntax": [
                "error",
                ...ID_SYNTAX,
                ...UI_SYNTAX,
                ...VIEW_SYNTAX,
            ],
        },
    },
    {
        files: ["frontend/src/lib/**/*.{ts,tsx}"],
        rules: {
            "no-restricted-imports": restrictedImports(
                [],
                [DEEP_RELATIVE, LIB_ABOVE_COMPONENTS],
            ),
        },
    },
    {
        files: COMPONENTS,
        rules: { "starter/one-component-per-file": "error" },
    },
    {
        files: PRIMITIVES,
        rules: {
            "starter/one-component-per-file": ["error", { compound: true }],
        },
    },
    {
        files: TESTS,
        rules: {
            "max-lines": "off",
            "starter/api-access-boundary": "off",
        },
    },
];

const eslintConfig = [
    ...defineConfig([
        globalIgnores([
            "node_modules/**",
            "frontend/node_modules/**",
            "frontend/dist/**",
            ".forge/**",
            ".claude/**",
            ".agents/**",
            "coverage/**",
        ]),
    ]),
    ...starterConfig,
];

export default eslintConfig;
