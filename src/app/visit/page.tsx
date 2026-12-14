import { Review } from "@/lib/components/review";
import { c, maps, pages } from "@/lib/content";
import { Photo, Action, meta } from "@/lib/components/ui";
export const metadata = meta("visit");
export default function Visit() {
  return (
    <>
      <section className="split butter">
        <div>
          <h1>{pages.visit[0]}</h1>
          <p>{c.transit}</p>
          <a className="underline" href={c.directions}>
            {c.guide} ↗
          </a>
        </div>
        <div>
          <h2 className="h3">{c.hotel}</h2>
          <p>
            {c.location}
            <br />
            {c.address}
            <br />
            {c.listed} · {c.hours}
          </p>
          <Action href={maps}>{c.map}</Action>
        </div>
      </section>
      <section className="split">
        <Photo id="event" priority />
        <div>
          <h2>{c.truck}</h2>
          <p>{c.follow}</p>
          <Action>{c.handle}</Action>
        </div>
      </section>
      <Review notes={[c.confirm, c.schedule]} />
    </>
  );
}
