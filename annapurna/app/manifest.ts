import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Annapurna — Multivendor Food & Pantry Delivery",
    short_name: "Annapurna",
    description:
      "Order fresh meals from trusted neighborhood kitchens, bakeries, cafes, and pantries.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFBF5",
    theme_color: "#C84B11",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
