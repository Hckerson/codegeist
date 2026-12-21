import { APP_NAME } from "@/lib/constants";
import { RecorderTrace } from "@/lib/icons";

export function AppMark() {
    return (
        <span className="flex items-center gap-2">
            <span
                aria-hidden
                className="bg-primary text-primary-foreground grid size-6 shrink-0 place-items-center rounded-md"
            >
                <RecorderTrace size={14} strokeWidth={1.6} />
            </span>
            <span className="font-display text-stealth-15 text-text tracking-demo-10 font-semibold whitespace-nowrap">
                {APP_NAME}
            </span>
        </span>
    );
}
