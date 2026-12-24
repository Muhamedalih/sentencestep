import type { MetadataRoute } from "next";

/**
 * Drives the browser's "Install as app" icon/name for the desktop and
 * Android home-screen shortcut. Without this file (and the PNG icons it
 * points at — the SVG favicon alone isn't enough for Chrome's installer),
 * Chrome falls back to a screenshot of the page as the shortcut's icon
 * instead of the actual SentenceStep mark.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SentenceStep — Learn English, letter by letter",
    short_name: "SentenceStep",
    description:
      "Hear a sentence, type it letter by letter, and build fluency through Normal and Stories lessons.",
    // The app's identity for the browser: the same as start_url, so copies already installed stay the same app.
    id: "/",
    start_url: "/",
    display: "standalone",
    background_color: "#020202",
    // Android paints the strip under the installed app (behind the gesture line) in this colour, on every
    // page: the site's black, as the bar above it (SITE_VIEWPORT), not the logo's indigo.
    theme_color: "#020202",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
