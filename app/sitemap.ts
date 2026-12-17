import type { MetadataRoute } from "next";
import { COURSES, href } from "@/lib/courses";
import { SITE_URL } from "@/lib/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap { return ["/", "/openu/", "/bagrut/", "/private/", "/questions/", ...COURSES.map(href)].map((p) => ({ url: SITE_URL + p })); }
