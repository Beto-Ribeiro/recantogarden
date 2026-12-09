import type { SVGProps } from "react";

export type IconName =
  | "home"
  | "grid"
  | "layers"
  | "leaf"
  | "phone"
  | "sun"
  | "moon"
  | "search"
  | "arrow"
  | "arrowUpRight"
  | "arrowDown"
  | "cube"
  | "whatsapp"
  | "mapPin"
  | "clock"
  | "instagram"
  | "facebook"
  | "close"
  | "check";

interface IconProps extends SVGProps<SVGSVGElement> {
  name: IconName;
  size?: number;
}

export function Icon({ name, size = 20, className, ...props }: IconProps) {
  const shared: SVGProps<SVGSVGElement> = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
    className,
    ...props,
  };

  switch (name) {
    case "home":
      return (
        <svg {...shared}>
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5.5 9.5V20h13V9.5" />
        </svg>
      );
    case "grid":
      return (
        <svg {...shared}>
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
        </svg>
      );
    case "layers":
      return (
        <svg {...shared}>
          <path d="M4 8.5 12 4l8 4.5-8 4.5-8-4.5Z" />
          <path d="m4 13.5 8 4.5 8-4.5" />
          <path d="m4 17.5 8 4.5 8-4.5" />
        </svg>
      );
    case "leaf":
      return (
        <svg {...shared}>
          <path d="M19 5c-7 0-12 4-13 13 9-1 13-6 13-13Z" />
          <path d="M5 19c3-4 6-7 10-9" />
        </svg>
      );
    case "phone":
      return (
        <svg {...shared}>
          <path d="M5 4.5h3.5l1.5 4-2 1.5a13 13 0 0 0 6 6l1.5-2 4 1.5V19a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 3 6.7 2 2 0 0 1 5 4.5Z" />
        </svg>
      );
    case "sun":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2.5 12h2M19.5 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case "moon":
      return (
        <svg {...shared}>
          <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" />
        </svg>
      );
    case "search":
      return (
        <svg {...shared}>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4.2 4.2" />
        </svg>
      );
    case "arrow":
      return (
        <svg {...shared}>
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        </svg>
      );
    case "arrowUpRight":
      return (
        <svg {...shared}>
          <path d="M7 17 17 7" />
          <path d="M9 7h8v8" />
        </svg>
      );
    case "arrowDown":
      return (
        <svg {...shared}>
          <path d="M12 5v14" />
          <path d="m6 13 6 6 6-6" />
        </svg>
      );
    case "cube":
      return (
        <svg {...shared}>
          <path d="M12 3 4.5 7.2v9.6L12 21l7.5-4.2V7.2L12 3Z" />
          <path d="M4.5 7.2 12 11.4l7.5-4.2" />
          <path d="M12 11.4V21" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg {...shared}>
          <path d="M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5Z" />
          <path d="M9.3 8.9c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6a7.3 7.3 0 0 0 2.7 2.7l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3-.1.6-.4.7-.5.4-1.5.7-2.8.2-1.8-.7-3.8-2.6-4.5-4.4-.5-1.3-.2-2.3.2-2.9Z" />
        </svg>
      );
    case "mapPin":
      return (
        <svg {...shared}>
          <path d="M12 20.5s6-5.7 6-10.5a6 6 0 1 0-12 0c0 4.8 6 10.5 6 10.5Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case "clock":
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...shared}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="3.8" />
          <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
        </svg>
      );
    case "facebook":
      return (
        <svg {...shared}>
          <path d="M14.5 20.5v-7h2.4l.4-3h-2.8V8.8c0-.9.3-1.5 1.5-1.5h1.4V4.7c-.3 0-1.1-.2-2.1-.2-2.2 0-3.6 1.3-3.6 3.8v2.2H9.2v3h2.5v7h2.8Z" />
        </svg>
      );
    case "close":
      return (
        <svg {...shared}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
    case "check":
      return (
        <svg {...shared}>
          <path d="m5 12.5 4.2 4.2L19 7" />
        </svg>
      );
  }
}
