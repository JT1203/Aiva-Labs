import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AIVA Labs — Website Development, AI Automation & Custom Software",
    short_name: "AIVA Labs",
    description:
      "Custom business websites, web applications, AI solutions, and business automation built by AIVA Labs.",
    start_url: "/",
    display: "standalone",
    background_color: "#05070B",
    theme_color: "#087FFF",
    icons: [
      {
        src: "/brand/logo.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
