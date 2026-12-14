import Image from "next/image";
import Link from "next/link";
import { brand, c, ig, pages } from "../content";
export function meta(key: keyof typeof pages) {
  const [label, description] = pages[key],
    title = label + " | " + brand;
  return { title, description, openGraph: { title, description } };
}
export function Photo({ id }: { id: keyof typeof c.photos }) {
  const [file, width, height, alt] = c.photos[id];
  return (
    <Image
      className="photo"
      width={width}
      height={height}
      src={"/photos/" + file}
      sizes="(max-width: 760px) 88vw, 42vw"
      alt={alt}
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
      {children} {href.startsWith("/") ? "→" : "↗"}
    </Link>
  );
}
