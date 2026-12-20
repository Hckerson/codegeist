import { makeIcon as make } from "@/lib/icons/make-icon";

export const Calendar = make(
    <>
        <rect x="2.5" y="3.25" width="11" height="10.25" rx="1.75" />
        <path d="M2.5 6.5h11M5.5 2v2.5M10.5 2v2.5" />
    </>,
    "Calendar",
);
export const Clock = make(
    <>
        <circle cx="8" cy="8" r="5.75" />
        <path d="M8 4.75V8l2.25 1.5" />
    </>,
    "Clock",
);
export const Globe = make(
    <>
        <circle cx="8" cy="8" r="5.75" />
        <path d="M2.25 8h11.5M8 2.25c1.6 1.6 2.4 3.5 2.4 5.75S9.6 12.15 8 13.75C6.4 12.15 5.6 10.25 5.6 8S6.4 3.85 8 2.25z" />
    </>,
    "Globe",
);
export const Link = make(
    <>
        <path d="M6.75 9.25a2.75 2.75 0 0 0 3.9 0l2-2a2.75 2.75 0 0 0-3.9-3.9l-.7.7" />
        <path d="M9.25 6.75a2.75 2.75 0 0 0-3.9 0l-2 2a2.75 2.75 0 0 0 3.9 3.9l.7-.7" />
    </>,
    "Link",
);
export const External = make(
    <path d="M9.5 2.75h3.75V6.5M13.25 2.75 7.5 8.5M11.5 9.5v2.75a1 1 0 0 1-1 1H3.75a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1H6.5" />,
    "External",
);
export const Download = make(
    <path d="M8 2.75v7.5M4.75 7 8 10.25 11.25 7M3 13.25h10" />,
    "Download",
);
export const Upload = make(
    <path d="M8 10.25v-7.5M4.75 6 8 2.75 11.25 6M3 13.25h10" />,
    "Upload",
);
export const File = make(
    <path d="M4 2.5h5l3.5 3.5v7.5H4zM9 2.5V6h3.5" />,
    "File",
);
export const Folder = make(
    <path d="M2.5 4.25c0-.4.35-.75.75-.75h3l1.5 1.5h5c.4 0 .75.35.75.75v6.5c0 .4-.35.75-.75.75h-9.5a.75.75 0 0 1-.75-.75z" />,
    "Folder",
);
export const Image = make(
    <>
        <rect x="2.5" y="3" width="11" height="10" rx="1.75" />
        <circle cx="6" cy="6.5" r="1.1" />
        <path d="m2.75 11.5 3.4-3 2.4 2 1.6-1.4 3.1 2.6" />
    </>,
    "Image",
);
export const Paperclip = make(
    <path d="m12.75 7.5-4.9 4.9a3 3 0 0 1-4.25-4.25l5.3-5.3a2 2 0 0 1 2.85 2.85l-5.3 5.3a1 1 0 0 1-1.4-1.4L9.9 4.75" />,
    "Paperclip",
);
export const Send = make(
    <>
        <path d="M13.5 2.5 2.5 6.75l5 1.75 1.75 5z" />
        <path d="m13.5 2.5-6 6" />
    </>,
    "Send",
);
export const Mic = make(
    <>
        <rect x="6" y="2" width="4" height="7.5" rx="2" />
        <path d="M3.75 7.5a4.25 4.25 0 0 0 8.5 0M8 11.75v2.25" />
    </>,
    "Mic",
);
export const Play = make(
    <path d="M5 3.5v9l7.5-4.5z" fill="currentColor" />,
    "Play",
);
export const Pause = make(
    <path d="M5.25 3.5v9M10.75 3.5v9" strokeWidth={2} />,
    "Pause",
);
export const Stop = make(
    <rect
        x="4"
        y="4"
        width="8"
        height="8"
        rx="1.5"
        fill="currentColor"
        stroke="none"
    />,
    "Stop",
);
export const Volume = make(
    <path d="M7.5 3.25 4.6 5.6H2.6v4.8h2l2.9 2.35zM10 6.2a2.6 2.6 0 0 1 0 3.6M12 4.4a5.2 5.2 0 0 1 0 7.2" />,
    "Volume",
);
export const VolumeOff = make(
    <path d="M7.5 3.25 4.6 5.6H2.6v4.8h2l2.9 2.35zM10.25 6.4l3.2 3.2M13.45 6.4l-3.2 3.2" />,
    "VolumeOff",
);
export const Heart = make(
    <path d="M8 13.25S2.25 10 2.25 6.1A2.85 2.85 0 0 1 8 4.9a2.85 2.85 0 0 1 5.75 1.2C13.75 10 8 13.25 8 13.25z" />,
    "Heart",
);
export const Star = make(
    <path d="m8 2.25 1.75 3.6 3.95.55-2.85 2.8.7 3.95L8 11.3l-3.55 1.85.7-3.95L2.3 6.4l3.95-.55z" />,
    "Star",
);
export const Bookmark = make(
    <path d="M4.25 2.75h7.5v10.5L8 10.75l-3.75 2.5z" />,
    "Bookmark",
);
export const Share = make(
    <path d="M8 2.5v7.75M5 5.25 8 2.5l3 2.75M4.5 7.5h-.75a1 1 0 0 0-1 1v4a1 1 0 0 0 1 1h8.5a1 1 0 0 0 1-1v-4a1 1 0 0 0-1-1h-.75" />,
    "Share",
);
export const MoreH = make(
    <>
        <circle cx="3.75" cy="8" r=".9" fill="currentColor" stroke="none" />
        <circle cx="8" cy="8" r=".9" fill="currentColor" stroke="none" />
        <circle cx="12.25" cy="8" r=".9" fill="currentColor" stroke="none" />
    </>,
    "MoreH",
);
export const MoreV = make(
    <>
        <circle cx="8" cy="3.75" r=".9" fill="currentColor" stroke="none" />
        <circle cx="8" cy="8" r=".9" fill="currentColor" stroke="none" />
        <circle cx="8" cy="12.25" r=".9" fill="currentColor" stroke="none" />
    </>,
    "MoreV",
);
export const Grip = make(
    <>
        {[5.5, 10.5].flatMap((x) =>
            [4, 8, 12].map((y) => (
                <circle
                    key={`${x}${y}`}
                    cx={x}
                    cy={y}
                    r=".85"
                    fill="currentColor"
                    stroke="none"
                />
            )),
        )}
    </>,
    "Grip",
);
export const Menu = make(
    <path d="M2.75 4.5h10.5M2.75 8h10.5M2.75 11.5h10.5" />,
    "Menu",
);
export const Sidebar = make(
    <>
        <rect x="2.25" y="2.75" width="11.5" height="10.5" rx="1.75" />
        <path d="M6.25 2.75v10.5" />
    </>,
    "Sidebar",
);
export const Bulb = make(
    <path d="M6 11.25h4M6.5 13.5h3M8 2.25a4 4 0 0 0-2.4 7.2c.35.27.55.68.55 1.12v.18h3.7v-.18c0-.44.2-.85.55-1.12A4 4 0 0 0 8 2.25z" />,
    "Bulb",
);
