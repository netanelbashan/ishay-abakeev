"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV, PHONE, TEL, WA_HELLO } from "@/lib/site";
import { Check, ext } from "./bits";

export function Header() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const on = () => setSolid(scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => menu.current?.close(), [path]);
  const links = NAV.map((n) => <Link key={n.href} className="lk" href={n.href} aria-current={path.startsWith(n.href) ? "page" : undefined}>{n.label}</Link>);
  return (
    <header className="top" data-solid={solid || undefined}>
      <Link className="logo" href="/">ישי אבקייב <Check /></Link>
      <nav aria-label="ראשי">{links}</nav>
      <a className="wa" href={WA_HELLO} {...ext}>וואטסאפ</a>
      <button className="menu-btn" type="button" onClick={() => menu.current?.showModal()}>תפריט</button>
      <dialog ref={menu} className="menu" aria-label="תפריט" onClick={(e) => { if ((e.target as HTMLElement).closest("a")) menu.current?.close(); }}>
        <button className="menu-btn" type="button" onClick={() => menu.current?.close()}>סגירה</button>
        <nav aria-label="תפריט נייד">{links}</nav>
        <a className="btn" href={WA_HELLO} {...ext}><Check />לכתוב לי בוואטסאפ</a>
        <a className="btn-line" href={TEL}>להתקשר, <span className="ltr">{PHONE}</span></a>
      </dialog>
    </header>
  );
}
