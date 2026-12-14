"use client";
import { useEffect, useRef, useState } from "react";
import { categories, groupLabel } from "../menu";
export default function Categories() {
  const [active, setActive] = useState<string>(categories[0][0]);
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const sections = categories.map(([id]) => document.getElementById(id)!);
    function update() {
      const end =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 1;
      const edge = bar.current!.getBoundingClientRect().bottom + 20;
      const current = sections
        .filter((s) => s.getBoundingClientRect().top <= edge)
        .pop();
      setActive(end ? "truck" : (current || sections[0]).id);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  useEffect(() => {
    const el = bar.current!,
      link = el.querySelector<HTMLElement>("[aria-current]")!;
    if (!el.contains(document.activeElement))
      el.scrollLeft = link.offsetLeft - (el.clientWidth - link.offsetWidth) / 2;
  }, [active]);
  return (
    <nav ref={bar} className="categories" aria-label={groupLabel}>
      {categories.map(([id, label]) => (
        <a
          key={id}
          href={"#" + id}
          aria-current={id === active ? "location" : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
