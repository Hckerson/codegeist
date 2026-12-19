import { type ComponentProps, useId } from "react";
import { Label } from "@/components/ui/label";

type TextAreaFieldProps = Omit<ComponentProps<"textarea">, "id"> & {
    label: string;
    hint?: string | undefined;
};

export function TextAreaField({ label, hint, ...props }: TextAreaFieldProps) {
    const id = useId();
    const hintId = `${id}-hint`;
    return (
        <div className="flex flex-col gap-2">
            <Label htmlFor={id}>{label}</Label>
            <textarea
                id={id}
                rows={4}
                aria-describedby={hint ? hintId : undefined}
                className="border-input placeholder:text-muted-foreground focus-visible:border-ring w-full min-w-0 rounded-md border bg-transparent px-2.5 py-2 text-base outline-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm"
                {...props}
            />
            {hint ? (
                <p id={hintId} className="text-caption text-text-muted">
                    {hint}
                </p>
            ) : null}
        </div>
    );
}
