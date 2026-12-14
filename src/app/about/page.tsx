import Image from "next/image";
import { Review } from "@/lib/components/review";
import { brand, c } from "@/lib/content";
import { Photo, Action, meta } from "@/lib/components/ui";
export const metadata = meta("about");
export default function About() {
  return (
    <>
      <section className="split sky about">
        <Photo id="side" priority />
        <div>
          <h1>{c.about}</h1>
          <p>{c.story}</p>

          <Action href="/menu">{c.menu}</Action>
        </div>
      </section>
      <section className="split founder">
        <div>
          <h2 className="h3">{c.owner}</h2>
          <blockquote>“{c.personal}”</blockquote>
          <p>
            {c.favorite} · {c.favoriteName}
          </p>
        </div>
        <Photo id="lorenzo" />
      </section>
      <section className="split partners">
        <div>
          <Image
            src="/logo.png"
            width={264}
            height={218}
            sizes="220px"
            alt={brand}
          />
        </div>
        <div>
          <h2>{c.cream}</h2>
          <p className="h3">{c.build}</p>
        </div>
      </section>
      <section className="butter">
        <h2>{c.visit}</h2>
        <p>{c.locations}</p>
        <Action href="/visit">{c.visit}</Action>
        <Action href="/contact">{c.book}</Action>
      </section>
      <Review notes={[c.bio]} />
    </>
  );
}
