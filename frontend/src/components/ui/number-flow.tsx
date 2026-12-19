import NumberFlowBase, {
    styles,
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

function NumberFlow({
    ref,
    ...props
}: NumberFlowProps & { ref?: Ref<NumberFlowElement> | undefined }) {
    const attach = useCallback(
        (element: NumberFlowElement | null) => {
            adoptStyles(element);
            if (typeof ref === "function") return ref(element);
            if (ref) ref.current = element;
            return undefined;
        },
        [ref],
    );
    return <NumberFlowBase ref={attach} {...props} />;
}

export { NumberFlow };
