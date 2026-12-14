import type { Metadata } from "next";
import { brand, c } from "@/lib/content";
import { Action } from "@/lib/components/ui";
import Truck from "@/lib/components/truck";
export const metadata: Metadata = { title: c.missingTitle + " | " + brand };
export default function NotFound() {
  return (
    <section className="hero">
      <div>
        <b>{c.error}</b>
        <h1>{c.missing}</h1>
        <p>{c.missingDetail}</p>
        <Action href="/menu">{c.menu}</Action>
      </div>
      <Truck view="gone" />
    </section>
  );
}
