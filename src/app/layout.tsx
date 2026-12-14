import localFont from "next/font/local";
import { base } from "@/lib/url";
import { schema } from "@/lib/schema";
export const metadata = { metadataBase: base };
const body = localFont({
  src: "../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--body",
  display: "swap",
});
const display = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "../../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--display",
  display: "swap",
});
import "./globals.css";
import { labels } from "@/lib/content";
import Navbar from "@/lib/components/navbar";
import Footer from "@/lib/components/footer";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={body.variable + " " + display.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
        <a className="skip" href="#content">
          {labels.skip}
        </a>
        <Navbar />
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
