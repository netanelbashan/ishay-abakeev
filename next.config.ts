import type { NextConfig } from "next";
// ייצוא סטטי: תיקיית out עולה לכל אחסון, גם ל-GitHub Pages.
const config: NextConfig = { output: "export", basePath: process.env.NEXT_PUBLIC_BASE || undefined, trailingSlash: true, images: { unoptimized: true }, turbopack: { root: import.meta.dirname } };
export default config;
