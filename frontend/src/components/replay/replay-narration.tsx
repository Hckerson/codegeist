export function ReplayNarration({
    narrative,
}: {
    narrative: readonly string[];
}) {
    return (
        <div className="text-stealth-13 text-text-secondary flex flex-col gap-2 text-pretty">
            {narrative.map((line, index) => (
                <p key={`${index}:${line}`}>{line}</p>
            ))}
        </div>
    );
}
