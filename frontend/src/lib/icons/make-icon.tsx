import type { ReactNode, SVGProps } from "react";

export type IconProps = SVGProps<SVGSVGElement> & { size?: number | undefined };

const base = (size = 16): SVGProps<SVGSVGElement> => ({
    width: size,
    height: size,
    viewBox: "0 0 16 16",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    focusable: false,
});

export const makeIcon = (paths: ReactNode, name: string) => {
    const Icon = ({ size, ...rest }: IconProps) => (
        <svg {...base(size)} {...rest}>
            {paths}
        </svg>
    );
    Icon.displayName = name;
    return Icon;
};
