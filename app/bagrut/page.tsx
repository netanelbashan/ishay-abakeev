import type { Metadata } from "next";
import Link from "next/link";
import { MobileBar } from "@/components/MobileBar";
import { Check, ext } from "@/components/bits";
import { Doors, FaqList, Private, Quote, Steps, review } from "@/components/parts";
import { byTrack, bySlug, href } from "@/lib/courses";
import { FAQ, WA_HELLO } from "@/lib/site";

export const metadata: Metadata = { title: "קורסים לבגרות במתמטיקה ובמדעי המחשב", description: "קורסים מוקלטים לשאלון 899371 במדעי המחשב, לשאלון 471 במתמטיקה ול-3 יחידות. מ-199 ₪, עם פרק אחד בחינם." };
const m4 = bySlug("471"), m3 = bySlug("math-3");

export default function Bagrut() {
  return (
    <>
      <Doors title="איזו בגרות?" sub="קורסים מוקלטים, ושאלות בגרות פתורות במלואן." list={byTrack("bagrut")} />
      <section className="zone"><h2>4 יחידות או 3?</h2>
        <div className="cmp">{[m4, m3].map((c) => (
          <article key={c.slug} data-course={c.slug}><h3>{c.tag === "3 יחידות" ? "3 יחידות" : "4 יחידות, שאלון 471"}</h3><p>{c.about}</p>
            <ol>{c.syllabus.map((s) => <li key={s.t}>{s.t}</li>)}</ol><p className="row"><Link className="btn" href={href(c)}><Check draw />לקורס, {c.price} ₪</Link></p></article>))}</div></section>
      <section className="zone proof"><Quote r={review("אמא של רז")} big /><div><Quote r={review("אביה")} /><Quote r={review("אמא של הילה")} /></div></section>
      <Steps title="איך קונים קורס במתמטיקה" />
      <Private />
      <section className="zone ask"><div><h2>הורים ותלמידים שואלים</h2></div><div><FaqList items={FAQ.bagrut.items} /><a className="btn-line" href={WA_HELLO} {...ext}>שאלה בוואטסאפ</a></div></section>
      <MobileBar href={WA_HELLO} label="שאלה בוואטסאפ" external />
    </>
  );
}
