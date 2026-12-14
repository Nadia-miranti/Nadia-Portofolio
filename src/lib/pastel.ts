import type { PastelTone } from "@/data/portfolio";

export const PASTEL_SURFACE_MAP: Record<
  PastelTone,
  {
    bg: string;
    hoverBg: string;
    badgeBg: string;
    dotBg: string;
    border: string;
  }
> = {
  blush: {
    bg: "bg-blush/85",
    hoverBg: "hover:bg-blush",
    badgeBg: "bg-blush",
    dotBg: "bg-blush",
    border: "border-espresso/15",
  },
  butter: {
    bg: "bg-butter/85",
    hoverBg: "hover:bg-butter",
    badgeBg: "bg-butter",
    dotBg: "bg-butter",
    border: "border-espresso/15",
  },
  sage: {
    bg: "bg-sage/85",
    hoverBg: "hover:bg-sage",
    badgeBg: "bg-sage",
    dotBg: "bg-sage",
    border: "border-espresso/15",
  },
};
