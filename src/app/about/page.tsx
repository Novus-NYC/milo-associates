import { Review } from "@/lib/components/review";
import { c } from "@/lib/content";
import { Photo, Action, meta } from "@/lib/components/ui";
export const metadata = meta("about");
export default function About() {
  return (
    <>
      <section className="split sky">
        <div>
          <b>{c.owner}</b>
          <h1>{c.about}</h1>
          <p>{c.story}</p>

          <Action href="/menu">{c.menu}</Action>
        </div>
        <Photo id="street" priority />
      </section>
      <section className="text-center">
        <h2>{c.build}</h2>
        <Action href="/contact">{c.book}</Action>
      </section>
      <Review notes={[c.bio]} />
    </>
  );
}
