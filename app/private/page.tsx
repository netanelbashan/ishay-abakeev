import type { Metadata } from "next";
import { MobileBar } from "@/components/MobileBar";
import { Check, Ext, Thing, ext } from "@/components/bits";
import { FaqList, Quote, review } from "@/components/parts";
import { CALENDAR, FAQ, wa } from "@/lib/site";

export const metadata: Metadata = { title: "שיעור פרטי במתמטיקה ובמדעי המחשב", description: "שיעורים פרטיים בזום מכל הארץ, או פנים אל פנים באזור נוף איילון. מתמטיקה 3, 4 ו-5 יחידות, מדעי המחשב וקורסי האוניברסיטה הפתוחה." };
const ask = wa("היי ישי, אשמח לפרטים על שיעור פרטי. המקצוע והרמה: ");

export default function Private() {
  return (
    <>
      <section className="night tall on-dark" data-hero><Thing art="lamp" eager sizes="(max-width:760px) 60vw, 38vw" />
        <div><h1>מתחילים ממה שלא מובן.</h1><p>שיעור פרטי שנבנה סביב המטרה והפערים שלך. מסבירים, פותרים יחד, וקובעים מה הלאה.</p>
          <p className="row"><a className="btn" href={CALENDAR} {...ext}><Check draw />לבחירת שעה ביומן<Ext /></a><a className="btn-line" href={ask} {...ext}>שאלה בוואטסאפ</a></p></div></section>
      <section className="zone"><h2>מה לומדים</h2><div className="teach">
        <article><h3>חטיבה ותיכון</h3><ul><li>מתמטיקה, מחטיבה ועד 3, 4 ו-5 יחידות</li><li>מדעי המחשב והנדסת תוכנה</li><li>Java, C#‎, Python, C ואסמבלי</li><li>מבחנים, מתכונות ובגרויות</li></ul></article>
        <article><h3>הפתוחה ואקדמיה</h3><ul><li>פייתון (20937), בדיקת תוכנה (20946), אבטחה (20940)</li><li>Java, C#‎, ושפת C למערכות הפעלה</li><li>מתמטיקה בדידה, אלגברה לינארית, חדו״א ומבני נתונים</li><li>הכנה לממ״נים ולמבחן</li></ul></article></div></section>
      <section className="zone steps"><h2>איך נראה שיעור</h2><ol>
        {[["מה המטרה", "מבחן, בגרות או ממ״ן. מוצאים יחד איפה הפער."], ["פותרים על הלוח", "אני מסביר, ואז הפתרון עובר אליך. בזום עובדים על לוח דיגיטלי משותף."], ["מקבלים את הלוח", "בסוף השיעור נשלח PDF מסודר של כל מה שנכתב."]].map(([t, d], i) => <li key={t}><span className="step-n" aria-hidden="true">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
      <section className="where"><div><h2>בזום</h2><p>מכל הארץ, עם שיתוף מסך ולוח דיגיטלי.</p></div><div><h2>פנים אל פנים</h2><p>נוף איילון, שעלבים, מבוא חורון ומודיעין, בתיאום מראש.</p></div></section>
      <section className="zone wide-q"><Quote r={review("אמא של הילה")} big /></section>
      <section className="zone ask"><div><h2>לפני שקובעים</h2></div><div><FaqList items={FAQ.private.items} /><a className="btn" href={CALENDAR} {...ext}><Check draw />לבחירת שעה ביומן<Ext /></a></div></section>
      <MobileBar href={CALENDAR} label="לבחירת שעה ביומן" external />
    </>
  );
}
