import { PastelSky } from "./themes/pastel-sky";
import { WarmNatural } from "./themes/warm-natural";
import { CoolDark } from "./themes/cool-dark";

export const Themes = {
  "pastel-sky": PastelSky,
  "warm-natural": WarmNatural,
  "cool-dark": CoolDark,
} as const;

export type ThemeKey = keyof typeof Themes;
export type Theme = (typeof Themes)[ThemeKey];

// Default theme
export const Colors = PastelSky;
