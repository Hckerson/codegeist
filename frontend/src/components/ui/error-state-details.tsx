import { Collapsible } from "@base-ui/react/collapsible";
import { CopyButton } from "@/components/ui/copy-button";
import { strokeSvgProps } from "@/lib/icons/stroke-props";
import { cn } from "@/lib/utils/cn";

export function ErrorStateDetails({
    code,
    rows,
    details,
    report,
}: {
    code: string | undefined;
    rows: Array<[string, string]>;
    details: string | undefined;
    report: string;
}) {
    return (
        <Collapsible.Root className="border-border-light mt-4 border-t pt-2">
            <Collapsible.Trigger
                className={cn(
                    "group/details text-text-muted text-stealth-12 -mx-1.5 inline-flex h-7 max-w-[calc(100%+12px)] items-center gap-1 rounded-demo-md px-1.5 font-medium select-none",
                    "duration-demo-150 ease-in-out hover:bg-wash-hover hover:text-text-secondary data-panel-open:text-text-secondary transition-[background-color,color,scale] active:scale-[0.98]",
                )}
            >
                <svg
                    {...strokeSvgProps}
                    className="duration-demo-200 ease-in-out-quart size-3.5 transition-transform group-data-panel-open/details:rotate-90 motion-reduce:transition-none"
                >
                    <path d="m6.25 4.5 3.5 3.5-3.5 3.5" />
                </svg>
                <span className="shrink-0 whitespace-nowrap">
                    Technical details
                </span>
                {code && (
                    <span className="text-text-muted text-stealth-11 ms-1 min-w-0 truncate font-mono font-normal">
                        {code}
                    </span>
                )}
            </Collapsible.Trigger>
            <Collapsible.Panel
                className={cn(
                    "duration-demo-250 ease-in-out-quart h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity]",
                    "data-ending-style:duration-demo-180 data-ending-style:h-0 data-ending-style:opacity-0 data-starting-style:h-0 data-starting-style:opacity-0",
                    "[&[hidden]:not([hidden='until-found'])]:hidden",
                )}
            >
                <div className="border-border-light bg-background-muted rounded-demo-lg relative mt-2 border">
                    <div className="absolute end-1 top-1">
                        <CopyButton
                            value={report}
                            iconOnly
                            variant="ghost"
                            size="sm"
                            label="Copy error details"
                            copiedLabel="Copied error details"
                        />
                    </div>
                    {rows.length > 0 && (
                        <dl className="text-stealth-11-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1 px-3 py-2.5 pe-10 font-mono leading-4.25">
                            {rows.map(([k, v]) => (
                                <div key={k} className="contents">
                                    <dt className="text-text-muted">{k}</dt>
                                    <dd className="text-text-secondary min-w-0 [overflow-wrap:anywhere]">
                                        {v}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    )}
                    {details && (
                        <pre
                            className={cn(
                                "text-text-muted text-stealth-11 max-h-32 overflow-auto px-3 pb-2.5 font-mono leading-4 break-words whitespace-pre-wrap",
                                rows.length
                                    ? "border-border-light border-t pt-2.5"
                                    : "pe-10 pt-2.5",
                            )}
                        >
                            {details}
                        </pre>
                    )}
                </div>
            </Collapsible.Panel>
        </Collapsible.Root>
    );
}
