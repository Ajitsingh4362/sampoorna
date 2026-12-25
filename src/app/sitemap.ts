import type { MetadataRoute } from "next";
import { siteUrl } from "@/content/hospital";
import { treatments } from "@/content/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/eye-care", "/dental-care", "/doctors", "/appointment", "/contact", ...treatments.map((t) => `/treatments/${t.slug}`)].map((p) => ({ url: siteUrl + p }));
}
