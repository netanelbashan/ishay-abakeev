import { COURSES, buy, byTrack, href, type Course } from "@/lib/courses";
import { REVIEWS, SITE_URL } from "@/lib/site";
import { Bundle } from "./Bundle";
import { MobileBar } from "./MobileBar";
import { Solve } from "./Solve";
import { Check, Ext, Num, Thing, ext } from "./bits";
import { Quote, Steps, Tiles } from "./parts";

export function CoursePage({ c }: { c: Course }) {
  const shop = !!c.buyUrl, buyLabel = shop ? "לקנייה באתר LevelUp" : "לקנייה בוואטסאפ";
  const r = c.slug === "20937" ? REVIEWS[0] : c.slug === "20940" || c.slug === "20946" ? REVIEWS[1] : c.slug === "899371" ? REVIEWS[4] : REVIEWS[3];
  const others = COURSES.filter((x) => x.track === c.track && x.slug !== c.slug);
  const ld = { "@context": "https://schema.org", "@type": "Course", name: c.title, courseCode: c.num, description: c.about, url: SITE_URL + href(c), inLanguage: "he", provider: { "@type": "Person", name: "ישי אבקייב" }, offers: { "@type": "Offer", price: c.price, priceCurrency: "ILS", category: "Paid" } };
  return (
    <div data-course={c.slug}>
      <section className="chero" data-hero>
        <div>
          {c.num ? <p className="cnum"><Num n={c.num} /><span>{c.track === "openu" ? "קורס בפתוחה" : "שאלון בגרות"}</span></p> : <p className="cnum"><span>בגרות, כיתה י״א</span></p>}
          <h1>{c.title}</h1>
          <p className="lead">{c.about}</p>
          <p className="price"><strong>{c.price} ₪</strong>{c.elsewhere && <span>באתרים שמוכרים את הקורס: {c.elsewhere} ₪</span>}{shop && <span>נמכר באתר LevelUp</span>}</p>
          <p className="row"><a className="btn" href={buy(c)} {...ext}><Check draw />{buyLabel}<Ext /></a><a className="btn-line" href={c.free.href} {...ext}>{c.free.label}<Ext /></a></p>
        </div>
        <Thing art={c.art} eager sizes="(max-width:760px) 60vw, 42vw" />
      </section>
      <section className="zone gains"><h2>מה יהיה לך בסוף</h2><ul>{c.gains.map((g) => <li key={g}><Check />{g}</li>)}</ul><dl>{c.facts.slice(0, 2).map(([n, t]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl></section>
      {c.slug === "20940" && <Solve />}
      <section className="zone syl"><div><h2>כל מה שבפנים</h2><p>הנושא שמסתבך לך נמצא כאן? כל הפרקים פתוחים לקריאה.</p></div>
        <ol>{c.syllabus.map((s, i) => <li key={s.t}><span className="syl-n" aria-hidden="true">{i + 1}</span><div><h3>{s.t}</h3><ul>{s.l.map((l) => <li key={l}>{l}</li>)}</ul></div></li>)}</ol></section>
      <section className="taste pic"><Thing art="chest" sizes="(max-width:760px) 60vw, 38vw" /><h2>קודם רואים, אחר כך מחליטים.</h2><p>{c.free.note}</p><p className="row"><a className="btn" href={c.free.href} {...ext}><Check draw />{c.free.label}<Ext /></a>{c.more && <a className="btn-line" href={c.more.href} {...ext}>{c.more.label}<Ext /></a>}</p></section>
      <section className="zone wide-q"><Quote r={r} big /></section>
      {c.track === "openu" && <section className="zone buyzone" data-buy id="buy"><div><h2>לומדים עוד קורס?</h2><p>קורס שני מוסיף 209 ₪, וכל השלושה יחד 800 ₪.</p></div><Bundle start={[c.slug]} /></section>}
      {!shop && <Steps />}
      <section><h2 className="zone-h">{c.track === "openu" ? "עוד קורסים בפתוחה" : "עוד קורסים לבגרות"}</h2><Tiles list={others} /></section>
      <MobileBar href={buy(c)} label={`${shop ? "לקנייה ב-LevelUp" : "לקנייה"}, ${c.price} ₪`} external />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
export const params = (t: Course["track"]) => byTrack(t).map((c) => ({ slug: c.slug }));
export const meta = (c: Course) => ({ title: c.num ? `${c.title}, ${c.tag}` : c.title, description: `${c.about} ${c.price} ₪.` });
