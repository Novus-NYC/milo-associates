import { c } from "@/lib/content";
import { menus, extra, Row, categories } from "@/lib/menu";
import { Action, Photo, meta } from "@/lib/components/ui";
import { Review } from "@/lib/components/review";
import Categories from "@/lib/components/categories";
import Mark from "@/lib/components/mark";
export const metadata = meta("menu");
function List({ rows }: { rows: Row[] }) {
  return (
    <dl>
      {rows.map(([item, price, desc, option]) => (
        <div key={item}>
          <dt>{item}</dt>
          <dd className="price">{price}</dd>
          {desc && <dd className="col-span-2 whitespace-pre-line">{desc}</dd>}
          {option && <dd className="addon col-span-2">{option}</dd>}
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
        <p>{c.prices}</p>
        <a href={c.pdf}>
          {c.pdfLabel} <span aria-hidden="true">↗</span>
        </a>
        <p>{extra.note}</p>
      </section>
      <Categories />
      {menus.map((m) => (
        <section className="list" key={m.title} id={m.title}>
          <div>
            <Mark id={m.title} />
            <h2>
              {m.title}
              <br />
              <em>{c.food}</em>
            </h2>
            <p>
              <b>{m.label}</b>
              <br />
              {m.note}
            </p>
          </div>
          <div>
            <List rows={m.rows} />
            <a className="underline" href="#categories">
              {c.top}
              <span aria-hidden="true"> ↑</span>
            </a>
          </div>
        </section>
      ))}
      <section id="breakfast" className="split butter">
        <div>
          <Mark id="breakfast" />
          <h2 className="h3">{extra.title}</h2>
        </div>
        <List rows={extra.rows} />
      </section>
      <section id="dessert" className="split">
        <div>
          <Mark id="dessert" />
          <h2>{extra.dessert}</h2>
        </div>
        <List rows={[[extra.cannoli, extra.price]]} />
      </section>
      <section id="drinks" className="split pink">
        <div>
          <Mark id="drinks" />
          <h2>{categories[4][1]}</h2>
        </div>
        <p className="h3">{extra.drinks}</p>
      </section>
      <section id="truck" className="split sky">
        <div className="truck-pair">
          <Photo id="close" />
          <Photo id="oreo" />
        </div>
        <div>
          <Mark id="truck" />
          <h2>{c.truck}</h2>
          <ul className="selection">
            {c.selections.map((dish) => (
              <li key={dish}>{dish}</li>
            ))}
          </ul>
          <h3>{c.cream}</h3>
          <p>{c.truckFood}</p>
          <Action href="/contact">{c.book}</Action>
        </div>
      </section>
      <Review notes={[c.truckMenu]} />
    </>
  );
}
