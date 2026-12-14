import { Review } from "@/lib/components/review";
import { c } from "@/lib/content";
import { Action, Photo, meta } from "@/lib/components/ui";
import Truck from "@/lib/components/truck";
export const metadata = meta("contact");
export default function Contact() {
  return (
    <>
      <section className="hero contact">
        <div>
          <div>{c.combo}</div>
          <h1>{c.party}</h1>
          <p>{c.partyHint}</p>
          <Action />
          <a href={c.tel}>
            {c.call} · {c.phone}
          </a>
          {!c.email.startsWith("[ASK OWNER") && (
            <a href={"mailto:" + c.email}>{c.email}</a>
          )}
        </div>
        <Truck view="window" />
      </section>
      <section className="split">
        <Photo id="front" priority />
        <div>
          <h2>{c.truck}</h2>
          <p>{c.partyTypes}</p>
          <Action href="/menu">{c.menu}</Action>
        </div>
      </section>
      <Review notes={[c.email]} />
    </>
  );
}
