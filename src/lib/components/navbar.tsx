"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { brand, nav, routes, newTab } from "../content";
export default function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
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
        <Image
          src="/apple-icon.png"
          width={180}
          height={180}
          sizes="58px"
          alt=""
          unoptimized
          priority
        />
        {brand}
      </Link>
      <nav className="flex items-center">{links}</nav>
      <a
        className="btn"
        href={nav.href}
        target="_blank"
        rel="noopener noreferrer"
      >
        {nav.cta} <span aria-hidden="true">↗</span>
        <span className="sr-only">{newTab}</span>
      </a>
      <button
        className="toggle"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        {nav.open}
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20">
          <path
            stroke="currentColor"
            strokeWidth="2"
            d="M2 4h16M2 10h16M2 16h16"
          />
        </svg>
      </button>
      <dialog
        ref={dialog}
        id="mobile-nav"
        onClose={() => setOpen(false)}
        aria-label={brand}
      >
        <button onClick={() => dialog.current?.close()}>
          {nav.close} <span aria-hidden="true">×</span>
        </button>
        <nav>{links}</nav>
      </dialog>
    </header>
  );
}
