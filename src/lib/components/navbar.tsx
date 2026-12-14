"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { brand, nav, routes } from "../content";
export default function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const path = usePathname();
  const links = routes.map(([href, label]) => (
    <Link
      key={href}
      href={href}
      aria-current={path === href ? "page" : undefined}
      onClick={() => dialog.current?.close()}
    >
      {label}
    </Link>
  ));
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between">
      <Link className="brand" href="/">
        <Image src="/logo.png" width={264} height={218} alt={brand} priority />
      </Link>
      <nav className="flex items-center">{links}</nav>
      <a
        className="btn"
        href={nav.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {nav.cta} ↗
      </a>
      <button
        className="toggle"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {nav.open} ☰
      </button>
      <dialog ref={dialog} aria-label={brand}>
        <button onClick={() => dialog.current?.close()}>{nav.close} ×</button>
        <nav>{links}</nav>
      </dialog>
    </header>
  );
}
