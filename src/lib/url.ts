const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const base = new URL(host ? "https://" + host : "http://localhost:3000");
export function absolute(path: string) {
  return new URL(path, base).href;
}
