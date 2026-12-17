import type { Metadata } from "next";
import { Bundle } from "@/components/Bundle";
import { MobileBar } from "@/components/MobileBar";
import { Thing } from "@/components/bits";
import { Doors, FaqList, Quote, Steps, review } from "@/components/parts";
import { byTrack } from "@/lib/courses";
import { FAQ, INCLUDED } from "@/lib/site";

export const metadata: Metadata = { title: "קורסים לאוניברסיטה הפתוחה: 20940, 20946, 20937", description: "קורסי עזר מוקלטים לאבטחת המרחב המקוון, לבדיקת תוכנה ולפייתון. 349 ₪ לקורס, שלושה ב-800 ₪, ופרק אחד בחינם." };

export default function OpenU() {
  return (
    <>
      <Doors title="מה מספר הקורס שלך?" sub="349 ₪ לקורס. שלושה ב-800 ₪." list={byTrack("openu")} />
      <section className="zone buyzone" data-buy id="buy"><div><h2>סמנו מה לומדים הסמסטר.</h2><p>שני קורסים עולים 558 ₪, ושלושה 800 ₪. באתרים שמוכרים את הקורסים כל אחד עולה 449 ₪.</p></div><Bundle /></section>
      <Steps />
      <section className="zone got"><h2>מה יש בתיקייה</h2><Thing art="chest" sizes="(max-width:760px) 70vw, 34vw" /><ul>{INCLUDED.map((x) => <li key={x.t}><h3>{x.t}</h3><p>{x.d}</p></li>)}</ul></section>
      <section className="zone wide-q"><Quote r={review("סטודנט בקורס פייתון")} big /></section>
      <section className="zone ask"><div><h2>לפני שקונים</h2><Thing art="question" sizes="(max-width:760px) 30vw, 20vw" /></div><div><FaqList items={FAQ.openu.items} /></div></section>
      <MobileBar href="#buy" label="לבחירת קורסים" />
    </>
  );
}
