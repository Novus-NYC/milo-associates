import { labels } from "../content";
export function Review({ notes }: { notes: string[] }) {
  if (process.env.VERCEL_ENV === "production") return null;
  return (
    <aside className="review">
      <b>{labels.review}</b>
      <ul>
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </aside>
  );
}
