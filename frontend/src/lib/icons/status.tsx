import { makeIcon as make } from "@/lib/icons/make-icon";

export const Info = make(
    <>
        <circle cx="8" cy="8" r="5.75" />
        <path d="M8 7.25v3.5" />
        <circle cx="8" cy="5.1" r=".6" fill="currentColor" stroke="none" />
    </>,
    "Info",
);
export const Alert = make(
    <>
        <circle cx="8" cy="8" r="5.75" />
        <path d="M8 5v3.5" />
        <circle cx="8" cy="10.9" r=".6" fill="currentColor" stroke="none" />
    </>,
    "Alert",
);
export const Warning = make(
    <>
        <path d="M7.1 2.9a1 1 0 0 1 1.8 0l5 9.1a1 1 0 0 1-.9 1.5H3a1 1 0 0 1-.9-1.5z" />
        <path d="M8 6.25v3" />
        <circle cx="8" cy="11.1" r=".6" fill="currentColor" stroke="none" />
    </>,
    "Warning",
);
export const CircleCheck = make(
    <>
        <circle cx="8" cy="8" r="5.75" />
        <path d="m5.5 8.25 1.75 1.75 3.25-3.75" />
    </>,
    "CircleCheck",
);
export const CircleX = make(
    <>
        <circle cx="8" cy="8" r="5.75" />
        <path d="m6 6 4 4M10 6l-4 4" />
    </>,
    "CircleX",
);
export const Help = make(
    <>
        <circle cx="8" cy="8" r="5.75" />
        <path d="M6.4 6.3a1.7 1.7 0 0 1 3.3.5c0 1.2-1.7 1.5-1.7 2.5" />
        <circle cx="8" cy="11.1" r=".6" fill="currentColor" stroke="none" />
    </>,
    "Help",
);
export const Sparkle = make(
    <path d="M8 2.25 9.35 6.65 13.75 8l-4.4 1.35L8 13.75 6.65 9.35 2.25 8l4.4-1.35z" />,
    "Sparkle",
);
export const Bolt = make(<path d="M8.75 2 3.75 9h4l-.5 5 5-7h-4z" />, "Bolt");
export const Refresh = make(
    <path d="M13 8a5 5 0 1 1-1.5-3.55M13 2.75V5h-2.25" />,
    "Refresh",
);
export const Undo = make(
    <path d="M5.5 5H10a3.25 3.25 0 0 1 0 6.5H6M5.5 5 7.75 2.75M5.5 5l2.25 2.25" />,
    "Undo",
);
export const Sun = make(
    <>
        <circle cx="8" cy="8" r="2.75" />
        <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.6 3.6l1.05 1.05M11.35 11.35l1.05 1.05M3.6 12.4l1.05-1.05M11.35 4.65 12.4 3.6" />
    </>,
    "Sun",
);
export const Moon = make(
    <path d="M13 9.6A5.5 5.5 0 0 1 6.4 3a5.5 5.5 0 1 0 6.6 6.6z" />,
    "Moon",
);
export const Monitor = make(
    <>
        <rect x="2" y="3" width="12" height="8" rx="1.5" />
        <path d="M6 13.5h4M8 11v2.5" />
    </>,
    "Monitor",
);
export const Terminal = make(
    <path d="m3.25 5 3 3-3 3M8.5 11h4.25" />,
    "Terminal",
);
export const Code = make(
    <path d="m5.5 4.5-3 3.5 3 3.5M10.5 4.5l3 3.5-3 3.5" />,
    "Code",
);
export const Command = make(
    <path d="M6 6V4.5A1.5 1.5 0 1 0 4.5 6H6zm0 0h4M6 6v4m4-4V4.5A1.5 1.5 0 1 1 11.5 6H10zm0 0v4m0 0h1.5A1.5 1.5 0 1 1 10 11.5V10zm0 0H6m0 0v1.5A1.5 1.5 0 1 1 4.5 10H6z" />,
    "Command",
);
export const CornerDownLeft = make(
    <path d="M12.75 3.5v4.75a1.5 1.5 0 0 1-1.5 1.5H3.5M6.25 7 3.5 9.75l2.75 2.75" />,
    "CornerDownLeft",
);
export const Hash = make(
    <path d="M5.75 2.75 4.75 13.25M11.25 2.75l-1 10.5M3 6h10.5M2.5 10H13" />,
    "Hash",
);
export const AtSign = make(
    <>
        <circle cx="8" cy="8" r="2.5" />
        <path d="M10.5 8v1a1.75 1.75 0 0 0 3.5 0V8a6 6 0 1 0-2.4 4.8" />
    </>,
    "AtSign",
);
export const Tag = make(
    <>
        <path d="M2.75 2.75h5l5.5 5.5-5 5-5.5-5.5z" />
        <circle cx="5.5" cy="5.5" r=".8" fill="currentColor" stroke="none" />
    </>,
    "Tag",
);
export const CreditCard = make(
    <>
        <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
        <path d="M2 6.5h12M4.5 10h2" />
    </>,
    "CreditCard",
);
export const Cart = make(
    <>
        <path d="M1.75 2.75h1.5l1.5 7.5h7.25l1.5-5.5H4" />
        <circle cx="5.5" cy="12.75" r=".9" />
        <circle cx="11.25" cy="12.75" r=".9" />
    </>,
    "Cart",
);
export const Mail = make(
    <>
        <rect x="2" y="3.5" width="12" height="9" rx="1.5" />
        <path d="m2.5 4.5 5.5 4.25 5.5-4.25" />
    </>,
    "Mail",
);
export const Message = make(
    <path d="M2.75 4.25c0-.8.7-1.5 1.5-1.5h7.5c.8 0 1.5.7 1.5 1.5v5.5c0 .8-.7 1.5-1.5 1.5H7.5L4.75 13.5v-2.25h-.5c-.8 0-1.5-.7-1.5-1.5z" />,
    "Message",
);
export const ThumbUp = make(
    <path d="M5 7.25v6H3a.75.75 0 0 1-.75-.75V8A.75.75 0 0 1 3 7.25zm0 0 2.5-4.5a1.4 1.4 0 0 1 1.9 1.3l-.4 2.2h3.3a1.25 1.25 0 0 1 1.2 1.6l-1.3 4.3a1.25 1.25 0 0 1-1.2.85H5" />,
    "ThumbUp",
);
export const ThumbDown = make(
    <path d="M11 8.75v-6h2a.75.75 0 0 1 .75.75V8a.75.75 0 0 1-.75.75zm0 0-2.5 4.5a1.4 1.4 0 0 1-1.9-1.3l.4-2.2H3.7a1.25 1.25 0 0 1-1.2-1.6l1.3-4.3a1.25 1.25 0 0 1 1.2-.85H11" />,
    "ThumbDown",
);
export const Maximize = make(
    <path d="M9.75 2.75h3.5v3.5M6.25 13.25h-3.5v-3.5M13.25 2.75 9.25 6.75M2.75 13.25l4-4" />,
    "Maximize",
);
export const Minimize = make(
    <path d="M13.25 6.25h-3.5v-3.5M2.75 9.75h3.5v3.5M9.75 6.25l3.5-3.5M6.25 9.75l-3.5 3.5" />,
    "Minimize",
);
export const ZoomIn = make(
    <>
        <circle cx="7" cy="7" r="4.25" />
        <path d="m10.25 10.25 3 3M5 7h4M7 5v4" />
    </>,
    "ZoomIn",
);
export const ZoomOut = make(
    <>
        <circle cx="7" cy="7" r="4.25" />
        <path d="m10.25 10.25 3 3M5 7h4" />
    </>,
    "ZoomOut",
);
export const Loader = make(
    <path d="M8 2.25a5.75 5.75 0 1 0 5.75 5.75" />,
    "Loader",
);
export const Dot = make(
    <circle cx="8" cy="8" r="2.5" fill="currentColor" stroke="none" />,
    "Dot",
);
