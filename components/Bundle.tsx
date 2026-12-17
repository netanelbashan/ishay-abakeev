"use client";
import { useState } from "react";
import { buyMany, byTrack, type Course } from "@/lib/courses";
import { BUNDLE } from "@/lib/site";
import { Check, ext } from "./bits";

const all = byTrack("openu");
const NOTE = ["סמנו קורס אחד לפחות", "קורס אחד", "שני קורסים, 20% הנחה", "שלושת הקורסים יחד"];

export function Bundle({ start = [all[0].slug] }: { start?: string[] }) {
  const [on, setOn] = useState(start);
  const picked: Course[] = all.filter((c) => on.includes(c.slug));
  const n = picked.length, total = BUNDLE[n], full = n * 349;
  return (
    <div className="bundle">
      <fieldset><legend className="sr-only">אילו קורסים?</legend>
        {all.map((c) => (
          <label className="tick" key={c.slug} data-course={c.slug}>
            <input type="checkbox" checked={on.includes(c.slug)} onChange={() => setOn((s) => (s.includes(c.slug) ? s.filter((x) => x !== c.slug) : [...s, c.slug]))} />
            <span className="box"><Check draw /></span><b>{c.title}</b><span className="end">{c.num}</span>
          </label>
        ))}
      </fieldset>
      <p className="sum" aria-live="polite"><span>{NOTE[n]}{n > 1 && <><br />חוסכים {full - total} ₪</>}</span><strong>{total} ₪</strong></p>
      {n ? <a className="btn" href={buyMany(picked, total)} {...ext}><Check draw />לקנייה בוואטסאפ</a> : <span className="btn" aria-disabled="true">לקנייה בוואטסאפ</span>}
    </div>
  );
}
