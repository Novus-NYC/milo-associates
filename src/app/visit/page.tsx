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
          <ol className="steps list-decimal">
            {c.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <a className="underline" href={c.directions}>
            {c.guide} <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div>
          <h2 className="h3">{c.hotel}</h2>
          <p>
            {c.location}
            <br />
            <strong className="address">{c.address}</strong>
            <br />
            <strong className="address">{c.hours}</strong>
            <br />({c.listed})
          </p>
          <Action href={maps}>{c.map}</Action>
        </div>
      </section>
      <section className="split">
        <div className="truck-pair">
          <Photo id="event" priority />
          <Photo id="banana" priority />
        </div>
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
