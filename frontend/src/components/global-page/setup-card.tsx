import { type ReactNode, useId } from "react";

export function SetupCard({
    title,
    hint,
    children,
}: {
    title: string;
    hint: string;
    children: ReactNode;
}) {
    const id = useId();
    return (
        <section
            aria-labelledby={id}
            className="border-border bg-background-alt flex flex-col gap-4 rounded-md border p-6"
        >
            <div className="flex flex-col gap-1">
                <h2 id={id} className="text-h5 text-text">
                    {title}
                </h2>
                <p className="text-text-secondary text-sm">{hint}</p>
            </div>
            {children}
        </section>
    );
}
