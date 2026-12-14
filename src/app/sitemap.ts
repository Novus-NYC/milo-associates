import { routes } from "@/lib/content";
import { absolute } from "@/lib/url";
export default function sitemap() {
  return routes.map(([url]) => ({ url: absolute(url) }));
}
