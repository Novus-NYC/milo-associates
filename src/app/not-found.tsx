import type { Metadata } from "next";
import { brand } from "@/lib/content";
import { Action } from "@/lib/components/ui";
import Truck from "@/lib/components/truck";
export const metadata: Metadata = { title: "Page not found | " + brand };
export default function NotFound() {
  return (
    <section className="hero">
      <div>
        <b>404</b>
        <h1>This page drove off.</h1>
        <p>The link may be old or mistyped. The menu and directions are still right here.</p>
        <Action href="/menu">View menu</Action>
      </div>
      <Truck />
    </section>
  );
}
