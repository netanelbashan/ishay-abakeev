import Link from "next/link";
import { COURSES, href, type Course } from "@/lib/courses";
import { CALENDAR, NAV, PHONE, REVIEWS, STEPS, TEL, WA_HELLO, type Faq, type Review } from "@/lib/site";
import { Check, Ext, Thing, ext } from "./bits";

export const Tiles = ({ list = COURSES }: { list?: Course[] }) => (
  <ul className="tiles" data-n={list.length}>
    {list.map((c) => (
      <li key={c.slug} data-course={c.slug}><Link href={href(c)}>
        <span className="tile-top"><b>{c.num ?? "3 יח״ל"}</b><b>{c.price} ₪</b></span>
        <Thing art={c.art} sizes="(max-width:760px) 45vw, 30vw" />
        <span className="tile-name">{c.title}</span>
      </Link></li>
    ))}
  </ul>
);

/** דלתות: הירו של עמוד קטגוריה. כל קורס הוא פס צבע בגובה המסך */
export const Doors = ({ title, sub, list }: { title: string; sub: string; list: Course[] }) => (
  <section className="doors" data-hero>
    <div className="doors-head"><h1>{title}</h1><p>{sub}</p></div>
    <ul>{list.map((c) => (
      <li key={c.slug} data-course={c.slug}><Link href={href(c)}>
        <span className="door-num">{c.num ?? "3 יח״ל"}</span>
        <Thing art={c.art} eager sizes="(max-width:760px) 30vw, 33vw" />
        <span className="door-txt"><b>{c.title}</b><span>{c.line}</span><strong>{c.price} ₪</strong></span>
      </Link></li>
    ))}</ul>
  </section>
);

export const Quote = ({ r, big = false }: { r: Review; big?: boolean }) => (
  <figure className={big ? "quote big" : "quote"}><p className="qh">{r.head}</p><blockquote>{r.text}</blockquote><figcaption><b>{r.who}</b>, {r.from}</figcaption></figure>
);
export const review = (who: string) => REVIEWS.find((r) => r.who === who)!;

export const Steps = ({ title = "מה קורה אחרי שלוחצים" }: { title?: string }) => (
  <section className="zone steps"><h2>{title}</h2><ol>{STEPS.map((s, i) => <li key={s.t}><span className="step-n" aria-hidden="true">{i + 1}</span><h3>{s.t}</h3><p>{withPhone(s.d)}</p></li>)}</ol></section>
);

/** מספר הטלפון נשאר בשורה אחת ובכיוון הנכון */
const withPhone = (t: string) => t.split(PHONE).flatMap((x, i) => (i ? [<a key={i} className="ltr" href={TEL}>{PHONE}</a>, x] : [x]));

export const FaqList = ({ items }: { items: Faq[] }) => <dl className="faq">{items.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{withPhone(f.a)}</dd></div>)}</dl>;

export const Private = () => (
  <section className="night on-dark">
    <Thing art="lamp" sizes="(max-width:760px) 60vw, 34vw" />
    <div><h2>או שיושבים על זה יחד.</h2>
      <p>שיעור פרטי בזום עם לוח דיגיטלי, או פנים אל פנים באזור נוף איילון. בסוף מקבלים PDF של כל מה שכתבנו.</p>
      <p className="row"><a className="btn" href={CALENDAR} {...ext}><Check draw />לבחירת שעה ביומן<Ext /></a><Link className="btn-line" href="/private/">איך נראה שיעור</Link></p></div>
  </section>
);

export const Finish = ({ to = "/openu/", label = "לבחירת קורס" }: { to?: string; label?: string }) => (
  <section className="finish"><h2>בהצלחה!</h2><Thing art="rocket" sizes="(max-width:760px) 70vw, 40vw" /><p className="row"><Link className="btn" href={to}><Check draw />{label}</Link><a className="btn-line" href={WA_HELLO} {...ext}>שאלה בוואטסאפ</a></p></section>
);

export const Footer = () => (
  <footer className="foot on-dark">
    <p className="logo">ישי אבקייב <Check /></p>
    <nav aria-label="קורסים"><h2>קורסים</h2><ul>{COURSES.map((c) => <li key={c.slug}><Link href={href(c)}>{c.title}</Link></li>)}</ul></nav>
    <nav aria-label="עמודים"><h2>באתר</h2><ul>{NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}<li><Link href="/terms/">תנאים, פרטיות ונגישות</Link></li></ul></nav>
    <div><h2>ליצור קשר</h2><ul><li><a href={WA_HELLO} {...ext}>וואטסאפ</a></li><li><a href={TEL}><span className="ltr">{PHONE}</span></a></li><li><a href={CALENDAR} {...ext}>יומן לקביעת שיעור</a></li></ul></div>
    <p className="small">© 2026 ישי אבקייב</p>
  </footer>
);
