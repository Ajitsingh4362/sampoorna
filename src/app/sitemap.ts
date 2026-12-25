import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/hospital";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/eye-care", "/dental-care", "/doctors", "/appointment", "/contact"].map((p) => ({ url: siteUrl + p }));
}
