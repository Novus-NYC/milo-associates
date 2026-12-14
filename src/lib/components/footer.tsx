import Link from "next/link";
import { brand, c, ig, novus, routes } from "../content";
export default function Footer() {
  return (
    <footer>
      <div>
        <strong>{brand}</strong>
        <p>{c.hotel}</p>
        <a href={c.hall}>{c.hours} ↗</a>
        <Link href="/visit">{c.visit} →</Link>
      </div>
      <div>
        {routes.map(([url, name]) => (
          <Link key={url} href={url}>
            {name}
          </Link>
        ))}
      </div>
      <div>
        <a href={ig}>{c.handle} ↗</a>
        <Link href="/contact">{c.book} →</Link>
        <a href={novus[0]} target="_blank" rel="noopener noreferrer">
          {novus[1]}
        </a>
      </div>
    </footer>
  );
}
