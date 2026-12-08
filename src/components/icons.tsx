import type { SVGProps } from "react";

/**
 * Kutlu Bilge ikon seti — ince (1.4px) çizgili, köşeli uçlu, editoryal.
 * Hazır ikon kütüphaneleri yerine markaya özgü çizildi.
 */
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 20, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.4,
    strokeLinecap: "square" as const,
    strokeLinejoin: "miter" as const,
    "aria-hidden": true,
    focusable: false,
    ...props,
  };
}

export const IconSearch = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5 20.5 20.5" />
  </svg>
);
export const IconMenu = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3.5 7h17M3.5 12h17M3.5 17h11" />
  </svg>
);
export const IconClose = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5.5 5.5l13 13M18.5 5.5l-13 13" />
  </svg>
);
export const IconArrowRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 12h15M13.5 6.5 19 12l-5.5 5.5" />
  </svg>
);
export const IconArrowLeft = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 12H5M10.5 6.5 5 12l5.5 5.5" />
  </svg>
);
export const IconArrowUpRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M7 17 17 7M8.5 7H17v8.5" />
  </svg>
);
export const IconChevronDown = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m6 9.5 6 6 6-6" />
  </svg>
);
export const IconBookmark = ({ filled, ...p }: IconProps & { filled?: boolean }) => (
  <svg {...base(p)}>
    <path d="M6.5 3.5h11v17l-5.5-4.2-5.5 4.2z" fill={filled ? "currentColor" : "none"} />
  </svg>
);
/** Beğeni: Bilge Yıldızı (sekiz köşeli yıldız) */
export const IconStar = ({ filled, ...p }: IconProps & { filled?: boolean }) => (
  <svg {...base(p)}>
    <path
      d="M12 2.6l2.55 3.3 4.1-.55-.55 4.1L21.4 12l-3.3 2.55.55 4.1-4.1-.55L12 21.4l-2.55-3.3-4.1.55.55-4.1L2.6 12l3.3-2.55-.55-4.1 4.1.55z"
      fill={filled ? "currentColor" : "none"}
      strokeLinejoin="miter"
    />
  </svg>
);
export const IconShare = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 3.5v12M7.5 8 12 3.5 16.5 8" />
    <path d="M5 12.5v8h14v-8" />
  </svg>
);
export const IconLink = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.2 1.2" />
    <path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.2-1.2" />
  </svg>
);
export const IconSun = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
  </svg>
);
export const IconMoon = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M19.5 14.6A8 8 0 0 1 9.4 4.5a8 8 0 1 0 10.1 10.1z" />
  </svg>
);
export const IconBell = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z" />
    <path d="M10 20.5h4" />
  </svg>
);
export const IconUser = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="8.5" r="4" />
    <path d="M4.5 20.5c1.2-3.8 4-5.5 7.5-5.5s6.3 1.7 7.5 5.5" />
  </svg>
);
export const IconComment = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 5h16v11H9.5L5 20v-4H4z" />
  </svg>
);
export const IconTextSize = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 19 8 5l5 14M4.8 14h6.4" />
    <path d="M14.5 19l3-8 3 8M15.4 16.6h4.2" />
  </svg>
);
export const IconPlus = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 4.5v15M4.5 12h15" />
  </svg>
);
export const IconMinus = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4.5 12h15" />
  </svg>
);
export const IconImage = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3.5" y="4.5" width="17" height="15" />
    <circle cx="9" cy="10" r="1.8" />
    <path d="m4 18 5-5 3.5 3.5L15 14l5 4.5" />
  </svg>
);
export const IconTrash = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4.5 6.5h15M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14" />
  </svg>
);
export const IconEdit = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 20h4L19 9l-4-4L4 16z" />
    <path d="M13.5 6.5l4 4" />
  </svg>
);
export const IconEye = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
export const IconClock = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7v5l3.5 2" />
  </svg>
);
export const IconLogout = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M14 4.5H5v15h9M10 12h10.5M17 8.5l3.5 3.5-3.5 3.5" />
  </svg>
);
export const IconSettings = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
  </svg>
);
export const IconShuffle = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18.5 4.5 21 7l-2.5 2.5M18.5 14.5 21 17l-2.5 2.5" />
  </svg>
);
export const IconCheck = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);
export const IconList = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M8.5 6.5h12M8.5 12h12M8.5 17.5h12M4 6.5h.01M4 12h.01M4 17.5h.01" strokeWidth={2} />
  </svg>
);
export const IconFeather = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M20 4c-7 0-13 5-13 12v4" />
    <path d="M7 16c5 0 9-2 11-6M7 12.5c3 0 6-1 8-3" />
  </svg>
);
export const IconExternal = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M14 4.5h5.5V10M19.5 4.5 11 13M18 14v5.5H4.5V6H10" />
  </svg>
);
export const IconGrid = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="6.5" height="6.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" />
  </svg>
);
export const IconMail = (p: IconProps) => (
  <svg {...base(p)}>
    <rect x="3.5" y="5.5" width="17" height="13" />
    <path d="m4 6.5 8 6.5 8-6.5" />
  </svg>
);
export const IconInbox = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3.5 13.5h5l1.5 2.5h4l1.5-2.5h5" />
    <path d="M5.5 5.5h13l2 8v5h-17v-5z" />
  </svg>
);
export const IconDots = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M5.5 12h.01M12 12h.01M18.5 12h.01" strokeWidth={2.6} />
  </svg>
);
export const IconReply = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M9.5 7 4.5 12l5 5M5 12h9.5a5 5 0 0 1 5 5v2" />
  </svg>
);
export const IconChart = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 20.5h16.5M6.5 17V11M11 17V6.5M15.5 17v-4M20 17V9" />
  </svg>
);
export const IconUsers = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="9" cy="8.5" r="3.5" />
    <path d="M2.5 19.5c.9-3.2 3.3-4.8 6.5-4.8s5.6 1.6 6.5 4.8" />
    <path d="M15.5 5.2a3.5 3.5 0 0 1 0 6.6M18 14.9c1.8.7 3 2.2 3.5 4.6" />
  </svg>
);
export const IconTag = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3.5 3.5h8l9 9-8 8-9-9z" />
    <circle cx="8" cy="8" r="1.4" />
  </svg>
);
export const IconLayers = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m12 3.5 9 4.5-9 4.5L3 8z" />
    <path d="m3 12 9 4.5 9-4.5M3 16l9 4.5 9-4.5" />
  </svg>
);
export const IconUpload = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M12 16V4M7 8.5 12 4l5 4.5M4.5 15v5h15v-5" />
  </svg>
);
export const IconQuote = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M4 18v-5.5C4 8.5 6 6 9.5 5.5M13.5 18v-5.5c0-4 2-6.5 5.5-7" />
    <path d="M4 12.5h5V18H4zM13.5 12.5h5V18h-5z" />
  </svg>
);
