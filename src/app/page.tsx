import { Review } from "@/lib/components/review";
import Link from "next/link";
import { c, brand } from "@/lib/content";
import { menus } from "@/lib/menu";
import { meta, Action, Photo } from "@/lib/components/ui";
import Truck from "@/lib/components/truck";
export const metadata = meta("home");
export default function Home() {
  return (
    <>
      <section className="hero">
        <div>
          <b>
            {brand} · {c.area}
          </b>
          <h1>
            {c.tag}
            <br />
            {c.get} <em>{c.pun}</em>
            <br />
            {c.end}
          </h1>
          <p>{c.intro}</p>
          <Action href="/menu">{c.menu}</Action>
          <Link className="inline" href="/visit">
            {c.visit} →
          </Link>
        </div>
        <Truck />
      </section>
      <section className="samples">
        {menus.map(({ title, rows }) => (
          <Link key={title} href={"/menu#" + title}>
            <h2>
              {title} <i>↗</i>
            </h2>
            {rows
              .slice(0, 3)
              .map(([name]) => name)
              .join(" · ")}
          </Link>
        ))}
      </section>
      <section className="split">
        <Photo id="side" />
        <div>
          <h2>{c.party}</h2>
          <p>{c.events}</p>
          <Action href="/contact">{c.book}</Action>
        </div>
      </section>
      <Review notes={[c.hello]} />
    </>
  );
}
