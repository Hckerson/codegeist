export type ErrorReportInput = {
    code?: string | undefined;
    status?: number | undefined;
    requestId?: string | undefined;
    occurredAt?: number | Date | undefined;
    details?: string | undefined;
};

export function errorReport({
    code,
    status,
    requestId,
    occurredAt,
    details,
}: ErrorReportInput) {
    const when =
        occurredAt == null
            ? undefined
            : new Date(occurredAt)
                  .toISOString()
                  .replace("T", " ")
                  .slice(0, 19) + " UTC";
    const rows = [
        ["Code", code],
        ["Status", status != null ? String(status) : undefined],
        ["Request", requestId],
        ["Time", when],
    ].filter((r): r is [string, string] => !!r[1]);
    const report = [
        ...rows.map(([k, v]) => `${k}: ${v}`),
        details ? `\n${details}` : "",
    ]
        .join("\n")
        .trim();
    return { rows, report, hasDetails: rows.length > 0 || !!details };
}
