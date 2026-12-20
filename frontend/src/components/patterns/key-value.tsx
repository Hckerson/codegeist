import {
    useContext,
    useRef,
    useState,
    type ComponentProps,
    type ReactNode,
} from "react";
import { KeyValueCopyAction } from "@/components/patterns/key-value-copy-action";
import { KeyValueEditor } from "@/components/patterns/key-value-editor";
import { KeyValueFlash } from "@/components/patterns/key-value-flash";
import { KeyValueRowAction } from "@/components/patterns/key-value-row-action";
import { KeyValueValue } from "@/components/patterns/key-value-value";
import { PATTERNS_COPY } from "@/lib/constants";
import { Pencil } from "@/lib/icons";
import { KeyValueListContext } from "@/lib/key-value-context";
import type { KeyValueFlashTone, KeyValueTruncate } from "@/lib/types";
import { cn } from "@/lib/utils/cn";

export type KeyValueProps = Omit<
    ComponentProps<"div">,
    "children" | "onCopy"
> & {
    label: ReactNode;
    children?: ReactNode | undefined;
    copyValue?: string | undefined;
    mono?: boolean | undefined;
    truncate?: KeyValueTruncate | undefined;
    href?: string | undefined;
    onSave?: ((next: string) => void | Promise<unknown>) | undefined;
    editValue?: string | undefined;
    validate?: ((draft: string) => string | null) | undefined;
    emptyLabel?: string | undefined;
};

export function KeyValue({
    label,
    children,
    copyValue,
    mono = false,
    truncate = "end",
    href,
    onSave,
    editValue,
    validate,
    emptyLabel = PATTERNS_COPY.notSet,
    className,
    ...rest
}: KeyValueProps) {
    const { divided } = useContext(KeyValueListContext);
    const [editing, setEditing] = useState(false);
    const [flash, setFlash] = useState<{ n: number; tone: KeyValueFlashTone }>({
        n: 0,
        tone: "copied",
    });
    const editRef = useRef<HTMLButtonElement>(null);
    const empty = children == null || children === "" || children === false;
    const text = typeof children === "string" ? children : undefined;
    const name = typeof label === "string" ? label : undefined;
    const bump = (tone: KeyValueFlashTone) =>
        setFlash((current) => ({ n: current.n + 1, tone }));

    return (
        <div
            data-editing={editing || undefined}
            className={cn(
                "group/kv relative grid min-h-10 grid-cols-[var(--kv-label)_minmax(0,1fr)] items-center gap-x-4 py-1.5",
                "@max-sm:grid-cols-1 @max-sm:gap-y-0.5 @max-sm:py-2",
                divided && "border-border-light border-b last:border-b-0",
                className,
            )}
            {...rest}
        >
            <dt className="text-stealth-12-5 text-text-muted self-start truncate pt-1.25 @max-sm:pt-0">
                {label}
            </dt>
            <dd className="flex min-h-7 min-w-0 items-center gap-1">
                {editing && onSave ? (
                    <KeyValueEditor
                        initial={editValue ?? text ?? ""}
                        label={name ?? PATTERNS_COPY.value}
                        mono={mono}
                        validate={validate}
                        onSave={onSave}
                        onDone={(didSave) => {
                            setEditing(false);
                            if (didSave) bump("saved");
                            requestAnimationFrame(() =>
                                editRef.current?.focus(),
                            );
                        }}
                    />
                ) : (
                    <>
                        <span
                            className={cn(
                                "text-text relative isolate flex min-w-0 items-center",
                                mono &&
                                    "text-stealth-12 tracking-demo-mono font-mono",
                            )}
                        >
                            <KeyValueValue
                                empty={empty}
                                emptyLabel={emptyLabel}
                                truncate={truncate}
                                href={href}
                            >
                                {children}
                            </KeyValueValue>
                            <KeyValueFlash token={flash.n} tone={flash.tone} />
                        </span>
                        {copyValue || onSave ? (
                            <span className="flex shrink-0 items-center">
                                {copyValue && !empty ? (
                                    <KeyValueCopyAction
                                        text={copyValue}
                                        label={name ?? PATTERNS_COPY.valueLower}
                                        onCopied={() => bump("copied")}
                                    />
                                ) : null}
                                {onSave ? (
                                    <KeyValueRowAction
                                        ref={editRef}
                                        aria-label={PATTERNS_COPY.edit(
                                            name ?? PATTERNS_COPY.valueLower,
                                        )}
                                        onClick={() => setEditing(true)}
                                    >
                                        <Pencil size={13} />
                                    </KeyValueRowAction>
                                ) : null}
                            </span>
                        ) : null}
                    </>
                )}
            </dd>
        </div>
    );
}
