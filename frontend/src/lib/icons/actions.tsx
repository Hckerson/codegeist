import { makeIcon as make } from "@/lib/icons/make-icon";

export const Check = make(<path d="M3.5 8.5 6.5 11.5 12.5 4.5" />, "Check");
export const X = make(<path d="m4.5 4.5 7 7M11.5 4.5l-7 7" />, "X");
export const Plus = make(<path d="M8 3.5v9M3.5 8h9" />, "Plus");
export const Minus = make(<path d="M3.5 8h9" />, "Minus");
export const ChevronDown = make(
    <path d="m4.5 6.25 3.5 3.5 3.5-3.5" />,
    "ChevronDown",
);
export const ChevronUp = make(
    <path d="m4.5 9.75 3.5-3.5 3.5 3.5" />,
    "ChevronUp",
);
export const ChevronLeft = make(
    <path d="M9.75 4.5 6.25 8l3.5 3.5" />,
    "ChevronLeft",
);
export const ChevronRight = make(
    <path d="m6.25 4.5 3.5 3.5-3.5 3.5" />,
    "ChevronRight",
);
export const ChevronsUpDown = make(
    <path d="m5 6 3-3 3 3M5 10l3 3 3-3" />,
    "ChevronsUpDown",
);
export const ArrowUp = make(<path d="M8 13V3M4 7l4-4 4 4" />, "ArrowUp");
export const ArrowDown = make(<path d="M8 3v10M4 9l4 4 4-4" />, "ArrowDown");
export const ArrowLeft = make(<path d="M13 8H3M7 4 3 8l4 4" />, "ArrowLeft");
export const ArrowRight = make(<path d="M3 8h10M9 4l4 4-4 4" />, "ArrowRight");
export const ArrowUpRight = make(
    <path d="M5 11 11 5M6 5h5v5" />,
    "ArrowUpRight",
);
export const Search = make(
    <>
        <circle cx="7" cy="7" r="4.25" />
        <path d="m10.25 10.25 3 3" />
    </>,
    "Search",
);
export const Copy = make(
    <>
        <rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.75" />
        <path d="M10.5 5.5V4.25A1.25 1.25 0 0 0 9.25 3h-5A1.25 1.25 0 0 0 3 4.25v5A1.25 1.25 0 0 0 4.25 10.5H5.5" />
    </>,
    "Copy",
);
export const Trash = make(
    <path d="M3 4.5h10M6.5 4.5V3.25h3V4.5M4.5 4.5l.6 8.1a1 1 0 0 0 1 .9h3.8a1 1 0 0 0 1-.9l.6-8.1M6.75 7v4M9.25 7v4" />,
    "Trash",
);
export const Pencil = make(
    <path d="M10.5 3.25a1.4 1.4 0 0 1 2 2L5.75 12 3 12.75 3.75 10z" />,
    "Pencil",
);
export const Eye = make(
    <>
        <path d="M1.75 8S4 3.75 8 3.75 14.25 8 14.25 8 12 12.25 8 12.25 1.75 8 1.75 8z" />
        <circle cx="8" cy="8" r="2" />
    </>,
    "Eye",
);
export const EyeOff = make(
    <>
        <path d="M6.6 3.9A6 6 0 0 1 8 3.75C12 3.75 14.25 8 14.25 8a11 11 0 0 1-1.6 2.2M4.2 5.2A10.6 10.6 0 0 0 1.75 8S4 12.25 8 12.25a6 6 0 0 0 3-.8" />
        <path d="M6.6 6.6a2 2 0 0 0 2.8 2.8M2.5 2.5l11 11" />
    </>,
    "EyeOff",
);
export const Lock = make(
    <>
        <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
        <path d="M5.5 7V5.25a2.5 2.5 0 0 1 5 0V7" />
    </>,
    "Lock",
);
export const Unlock = make(
    <>
        <rect x="3.5" y="7" width="9" height="6.5" rx="1.5" />
        <path d="M5.5 7V5.25a2.5 2.5 0 0 1 4.8-1" />
    </>,
    "Unlock",
);
export const User = make(
    <>
        <circle cx="8" cy="5.5" r="2.5" />
        <path d="M3.25 13.25c.5-2.4 2.4-3.75 4.75-3.75s4.25 1.35 4.75 3.75" />
    </>,
    "User",
);
export const Users = make(
    <>
        <circle cx="6" cy="5.5" r="2.25" />
        <path d="M2 13c.4-2.2 2-3.5 4-3.5s3.6 1.3 4 3.5M10.5 3.4a2.25 2.25 0 0 1 0 4.2M11.75 9.7c1.2.5 2 1.7 2.25 3.3" />
    </>,
    "Users",
);
export const Settings = make(
    <>
        <circle cx="8" cy="8" r="2" />
        <path d="M8 1.75v1.5M8 12.75v1.5M1.75 8h1.5M12.75 8h1.5M3.6 3.6l1.05 1.05M11.35 11.35l1.05 1.05M3.6 12.4l1.05-1.05M11.35 4.65 12.4 3.6" />
    </>,
    "Settings",
);
export const Sliders = make(
    <path d="M3 4.5h6M12 4.5h1M3 11.5h1M7 11.5h6M10.5 3v3M5.5 10v3" />,
    "Sliders",
);
export const Filter = make(
    <path d="M2.75 3.5h10.5L9.25 8.5v4l-2.5-1v-3z" />,
    "Filter",
);
export const Home = make(
    <path d="M2.75 7 8 2.75 13.25 7v5.75a.75.75 0 0 1-.75.75h-3v-4h-3v4h-3a.75.75 0 0 1-.75-.75z" />,
    "Home",
);
export const Inbox = make(
    <path d="M2.5 9.5 4 3.75h8L13.5 9.5v3a.75.75 0 0 1-.75.75H3.25a.75.75 0 0 1-.75-.75zM2.5 9.5h3l.75 1.5h3.5l.75-1.5h3" />,
    "Inbox",
);
export const Bell = make(
    <path d="M4 11V7a4 4 0 0 1 8 0v4l1.25 1.25H2.75zM6.5 13.75a1.6 1.6 0 0 0 3 0" />,
    "Bell",
);
