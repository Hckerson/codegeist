import { type ComponentProps, useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type TextFieldProps = Omit<ComponentProps<typeof Input>, "id"> & {
    label: string;
    hint?: string | undefined;
};

export function TextField({ label, hint, ...props }: TextFieldProps) {
    const id = useId();
    const hintId = `${id}-hint`;
    return (
        <div className="flex flex-col gap-2">
            <Label htmlFor={id}>{label}</Label>
            <Input
                id={id}
                autoComplete="off"
                aria-describedby={hint ? hintId : undefined}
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
