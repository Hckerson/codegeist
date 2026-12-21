import { extendTailwindMerge, type ClassNameValue } from "tailwind-merge";

const merge = extendTailwindMerge({
    extend: {
        theme: {
            spacing: [
                "sidebar",
                "replay-sidebar",
                "page-aside",
                "shell",
                "sidebar-mobile",
                "sidebar-rail",
                "header",
                "settings-nav",
                "nav-item",
                "touch-min",
                "control-sm",
                "control-md",
                "control-lg",
                "avatar",
                "form-label",
            ],
            tracking: [
                "demo-5",
                "demo-6",
                "demo-10",
                "demo-12",
                "demo-15",
                "demo-caps",
                "demo-mono",
                "lanes-tight",
            ],
            radius: ["demo-sm", "demo-md", "demo-lg", "demo-xl", "lanes-panel"],
            leading: ["stealth"],
            container: ["page", "prose", "settings"],
            shadow: ["soft"],
            ease: ["tailwind-out"],
        },
        classGroups: {
            "font-size": [
                {
                    text: [
                        "h1",
                        "h2",
                        "h3",
                        "h4",
                        "h5",
                        "h6",
                        "label",
                        "caption",
                        "micro",
                        "base",
                        "code",
                        "stealth-2xs",
                        "stealth-11",
                        "stealth-11-5",
                        "stealth-12",
                        "stealth-12-5",
                        "stealth-13",
                        "stealth-14",
                        "stealth-14-5",
                        "stealth-15",
                        "stealth-9-5",
                        "stealth-16",
                        "lanes-title",
                        "lanes-body",
                        "lanes-clock",
                        "lanes-label",
                        "lanes-value",
                        "lanes-tick",
                        "lanes-lane",
                    ],
                },
            ],
            duration: [
                { duration: [(value: string) => /^demo-\d+$/.test(value)] },
            ],
        },
    },
});

type StateClass<State> = (state: State) => string | undefined;

type ClassValue<State> = ClassNameValue | StateClass<State>;

export function cn(...classes: ClassNameValue[]): string;
export function cn<State>(
    ...classes: ClassValue<State>[]
): string | ((state: State) => string);
export function cn<State>(...classes: ClassValue<State>[]) {
    const resolve = (state?: State) =>
        merge(
            classes.map((value) =>
                typeof value === "function" ? value(state as State) : value,
            ),
        );
    return classes.some((value) => typeof value === "function")
        ? (state: State) => resolve(state)
        : resolve();
}
