import { SETUP_COPY } from "@/lib/constants";
import { errorDetails } from "@/lib/utils/error-details";

export function ErrorNotice({ error }: { error: unknown }) {
    const { code, message } = errorDetails(error);
    return (
        <div
            role="alert"
            className="border-error bg-error-light text-text flex flex-col gap-1 rounded-md border p-3 text-sm"
        >
            {code ? (
                <p>
                    {SETUP_COPY.errorCode}:{" "}
                    <code className="font-mono">{code}</code>
                </p>
            ) : null}
            <p>{message}</p>
        </div>
    );
}
