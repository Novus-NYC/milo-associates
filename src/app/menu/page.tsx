import { Review } from "@/lib/components/review";
import { c } from "@/lib/content";
import { menus, extra } from "@/lib/menu";
import { Action, meta } from "@/lib/components/ui";
export const metadata = meta("menu");
function List({ rows }: { rows: string[][] }) {
  return (
    <dl>
      {rows.map(([item, price, desc]) => (
        <div key={item}>
          <dt>{item}</dt>
          <dd className="price">{price}</dd>
          {desc && <dd className="col-span-2">{desc}</dd>}
        </div>
      ))}
    </dl>
  );
}
export default function Menu() {
  return (
    <>
      <section className="banner" id="categories">
        <h1>{c.menuTitle}</h1>
        <b>{c.prices}</b>
        <div>
          {[...menus, { title: c.breakfast }, { title: c.truck }].map((m) => (
            <a
              className="inline"
              key={m.title}
              href={
                "#" +
                (m.title === c.breakfast
                  ? "breakfast"
                  : m.title === c.truck
                    ? "truck"
                    : m.title)
              }
            >
              {m.title} ↓
            </a>
          ))}
          <a className="inline" href={c.pdf}>
            {c.pdfLabel} ↗
          </a>
        </div>
      </section>
      {menus.map((m) => (
        <section className="list" key={m.title} id={m.title}>
          <div>
            <h2>
              {m.title}
              <br />
              <em>{c.food}</em>
            </h2>
            <p>{m.note}</p>
          </div>
          <div className="items">
            <List rows={m.rows} />
            <a className="underline" href="#categories">
              {c.top} ↑
            </a>
          </div>
        </section>
      ))}
      <section className="split butter" id="breakfast">
        <div>
          <h3>{extra.title}</h3>
          <List rows={extra.rows} />
          <p>{extra.note}</p>
        </div>
        <div>
          <h3>{extra.dessert}</h3>
          <List rows={[[extra.cannoli, extra.price]]} />
          <h3>{extra.drinks}</h3>
          <a className="inline" href={c.pdf}>
            {c.pdfLabel} ↗
          </a>
        </div>
      </section>
      <section className="sky" id="truck">
        <b>{c.truck}</b>
        <h2>{c.cream}</h2>
        <p>{c.truckFood}</p>

        <Action href="/visit">{c.visit}</Action>
      </section>
      <Review notes={[c.truckMenu]} />
    </>
  );
}
