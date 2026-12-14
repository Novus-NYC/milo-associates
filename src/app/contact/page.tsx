import { Review } from "@/lib/components/review";
import { c } from "@/lib/content";
import { Action, meta } from "@/lib/components/ui";
import Truck from "@/lib/components/truck";
export const metadata = meta("contact");
export default function Contact() {
  return (
    <>
      <section className="hero contact">
        <div>
          <b>{c.combo}</b>
          <h1>{c.party}</h1>
          <p>{c.partyHint}</p>
          <Action />
        </div>
        <Truck />
      </section>
      <Review notes={[c.phone, c.email]} />
    </>
  );
}
