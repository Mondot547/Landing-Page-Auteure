import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/books";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/mentions-legales", "/confidentialite"].map((p) => ({ url: `${SITE_URL}${p}`, lastModified: new Date() }));
}
