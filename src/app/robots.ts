import { absolute } from "@/lib/url";
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: absolute("/sitemap.xml"),
  };
}
