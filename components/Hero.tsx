"use client";
import Link from "next/link";
import { useState } from "react";
import { byTrack, href } from "@/lib/courses";
import { Check, Thing, ext } from "./bits";

const courses = byTrack("openu");

export function Hero() {
  const [slug, setSlug] = useState(courses[0].slug);
  const c = courses.find((x) => x.slug === slug)!;
  return (
    <section className="hero" data-course={slug} data-hero>
      <h1>יש לזה שיטה.</h1>
      <div className="pick">
        <fieldset className="nums">
          <legend>מה מספר הקורס שלך בפתוחה?</legend>
          {courses.map((x) => (
            <label key={x.slug}><input type="radio" name="course" value={x.slug} checked={x.slug === slug} onChange={() => setSlug(x.slug)} /><b>{x.num}</b>{x.short}</label>
          ))}
        </fieldset>
        <p className="about" aria-live="polite"><b>{c.title}</b>{c.line}</p>
        <div className="buy"><Link className="btn" href={href(c)}><Check draw />לקורס, {c.price} ₪</Link><a className="btn-line" href={c.free.href} {...ext}>פרק חינם</a></div>
        <p className="foot-row"><Link href="/bagrut/">בגרות ותיכון</Link><Link href="/private/">שיעור פרטי</Link></p>
      </div>
      <div className="obj" aria-hidden="true">
        {courses.map((x, i) => <Thing key={x.slug} art={x.art} eager={i === 0} className={x.slug === slug ? "on" : undefined} sizes="(max-width:760px) 60vw, 40vw" />)}
      </div>
      <p className="seal"><b>9.48</b><br />מתוך 10 במידרג</p>
    </section>
  );
}
