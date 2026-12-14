import Link from "next/link";
import { newTab, brand, c, ig, novus, routes } from "../content";
export default function Footer() {
  return (
    <footer>
      <div>
        <strong>{brand}</strong>
        <p>{c.hotel}</p>
        <a href={c.hall}>
          {c.hours} <span aria-hidden="true">↗</span>
        </a>
        <Link href="/visit">
          {c.visit} <span aria-hidden="true">→</span>
        </Link>
      </div>
      <div>
        {routes.map(([url, name]) => (
          <Link key={url} href={url}>
            {name}
          </Link>
        ))}
      </div>
      <div>
        <a href={c.tel}>{c.phone}</a>
        <a href={ig}>
          {c.handle} <span aria-hidden="true">↗</span>
        </a>
        <Link href="/contact">
          {c.book} <span aria-hidden="true">→</span>
        </Link>
        <a href={novus[0]} target="_blank" rel="noopener noreferrer">
          {novus[1]}
          <span className="sr-only">{newTab}</span>
        </a>
      </div>
    </footer>
  );
}
