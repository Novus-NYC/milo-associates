import { titles } from "../content";
import Image from "next/image";
import Link from "next/link";
import { brand, c, ig, pages } from "../content";
export function meta(key: keyof typeof pages) {
  const [, description] = pages[key],
    title = titles[key] + " | " + brand;
  return { title, description, openGraph: { title, description } };
}
export function Photo({
  id,
  priority = false,
}: {
  id: keyof typeof c.photos;
  priority?: boolean;
}) {
  const [file, width, height, alt] = c.photos[id];
  return (
    <Image
      className={"photo " + id}
      width={width}
      height={height}
      src={"/photos/" + file}
      sizes={
        id === "lorenzo"
          ? "(max-width:760px) 76vw, 360px"
          : width === 500
            ? "(max-width:760px) 82vw, min(40vw, 500px)"
            : "(max-width:760px) min(83vw,624px), min(38vw,624px)"
      }
      alt={alt}
      priority={priority}
    />
  );
}
export function Action({
  href = ig,
  children = c.message,
}: {
  href?: string;
  children?: React.ReactNode;
}) {
  return (
    <Link className="btn" href={href}>
      {children}{" "}
      <span aria-hidden="true">{href.startsWith("/") ? "→" : "↗"}</span>
    </Link>
  );
}
