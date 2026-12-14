import { labels } from "../content";
export function Review({ notes }: { notes: string[] }) {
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
