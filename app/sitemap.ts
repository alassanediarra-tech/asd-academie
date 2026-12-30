import type { MetadataRoute } from "next";

const pages = ["", "/formations", "/inscription", "/a-propos", "/faq", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `https://academie.asdlaslitech.com${page}`,
  }));
}
