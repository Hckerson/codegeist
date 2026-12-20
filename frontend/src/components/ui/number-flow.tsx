import NumberFlowBase, {
    styles,
    type Format,
    type NumberFlowElement,
    type NumberFlowProps,
} from "@number-flow/react";
import { useCallback, type Ref } from "react";

let adoptedSheet: CSSStyleSheet | undefined;

const numberFlowSheet = (): CSSStyleSheet => {
    if (!adoptedSheet) {
        adoptedSheet = new CSSStyleSheet();
        adoptedSheet.replaceSync(styles.join("\n"));
    }
    return adoptedSheet;
};

const adoptStyles = (element: NumberFlowElement | null) => {
    const root = element?.shadowRoot;
    if (!root || root.adoptedStyleSheets.includes(numberFlowSheet())) return;
    root.adoptedStyleSheets = [...root.adoptedStyleSheets, numberFlowSheet()];
};

type LooseProps = Omit<
    NumberFlowProps,
    "format" | "locales" | "prefix" | "suffix"
> & {
    format?: Format | undefined;
    locales?: Intl.LocalesArgument | undefined;
    prefix?: string | undefined;
    suffix?: string | undefined;
    ref?: Ref<NumberFlowElement> | undefined;
};

function NumberFlow({
    ref,
    format,
    locales,
    prefix,
    suffix,
    ...props
}: LooseProps) {
    const attach = useCallback(
        (element: NumberFlowElement | null) => {
            adoptStyles(element);
            if (typeof ref === "function") return ref(element);
            if (ref) ref.current = element;
            return undefined;
        },
        [ref],
    );
    return (
        <NumberFlowBase
            ref={attach}
            {...props}
            {...(format === undefined ? {} : { format })}
            {...(locales === undefined ? {} : { locales })}
            {...(prefix === undefined ? {} : { prefix })}
            {...(suffix === undefined ? {} : { suffix })}
        />
    );
}

export { NumberFlow };
