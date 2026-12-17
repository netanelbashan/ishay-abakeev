"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Check, ext } from "./bits";

/** פס תחתון בטלפון: מופיע אחרי המסך הראשון, נעלם ליד אזור הקנייה והפוטר. */
export function MobileBar({ href, label, external = false }: { href: string; label: string; external?: boolean }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); setShow(seen.size === 0); });
    document.querySelectorAll("[data-hero],[data-buy],footer").forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return <div className="mbar" data-show={show || undefined} inert={!show}>{external ? <a className="btn" href={href} {...ext}><Check />{label}</a> : <Link className="btn" href={href}><Check />{label}</Link>}</div>;
}
