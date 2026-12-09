import type { MetadataRoute } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DreamSleeve",
    short_name: "DreamSleeve",
    description:
      "Synchronized dual-haptic embodiment — DreamSleeve gates needle pain before the shot lands.",
    start_url: `${basePath}/`,
    display: "standalone",
    background_color: "#0c0f22",
    theme_color: "#0c0f22",
    icons: [
      {
        src: `${basePath}/icon.png`,
        sizes: "any",
        type: "image/png",
      },
      {
        src: `${basePath}/apple-icon.png`,
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
