import { preload } from "react-dom";
import "./fonts.css";

// The font files are in public/fonts, their CSS in fonts.css. The class sets the --font-* variable.
// Thai text is self-hosted (ADR-0007 design floor): the font ships with the app, not with the visitor's system.
export const notoThai = {
  variable: "ff-thai",
  preload: [
    "/fonts/noto-sans-thai-latin.65739977.woff2",
    "/fonts/noto-sans-thai-thai.0558c764.woff2",
  ],
};

// Text, headings and figures. globals.css names these families itself, so there is no class to set.
export const latinFonts = {
  preload: [
    "/fonts/dm-mono-400-latin.e1896b13.woff2",
    "/fonts/dm-mono-500-latin.9964608a.woff2",
    "/fonts/manrope-latin.8c2def02.woff2",
    "/fonts/space-grotesk-latin.06408904.woff2",
  ],
};

/** Asks for the main files before the CSS is read. Call it in the layout with the fonts the page uses. */
export function preloadFonts(...fonts: { readonly preload: readonly string[] }[]) {
  for (const href of fonts.flatMap((font) => font.preload)) {
    preload(href, { as: "font", type: "font/woff2", crossOrigin: "anonymous" });
  }
}
