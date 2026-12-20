import { useState } from "react";
import { initialsOf } from "@/lib/replay/leaderboard";

export function ResponderAvatar({
    name,
    src,
}: {
    name: string;
    src?: string | undefined;
}) {
    const [failed, setFailed] = useState(false);
    return (
        <span className="bg-skeleton text-text-secondary text-stealth-2xs leading-stealth relative grid size-7 shrink-0 place-items-center overflow-hidden rounded-full font-medium">
            {src && !failed ? (
                <img
                    src={src}
                    alt=""
                    width={28}
                    height={28}
                    className="size-full object-cover"
                    onError={() => setFailed(true)}
                />
            ) : (
                <span aria-hidden>{initialsOf(name)}</span>
            )}
        </span>
    );
}
