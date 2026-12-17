import Link from "next/link";
import { Hero } from "@/components/Hero";
import { MobileBar } from "@/components/MobileBar";
import { Solve } from "@/components/Solve";
import { Thing } from "@/components/bits";
import { FaqList, Finish, Private, Quote, Tiles, review } from "@/components/parts";
import { FAQ } from "@/lib/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Solve />
      <section aria-labelledby="all"><h2 id="all" className="zone-h">שישה קורסים. איזה שלך?</h2><Tiles /></section>
      <section className="zone proof" aria-label="מי שכבר נבחן">
        <Quote r={review("סטודנט בקורס פייתון")} big />
        <div><Quote r={review("אמא של רז")} /><Quote r={review("עילי")} /></div>
      </section>
      <section className="teacher" aria-labelledby="who">
        <div className="photo"><span><b>מקום לתמונה של ישי</b>חצי גוף, רקע חלק</span></div>
        <div className="teacher-t"><h2 id="who">למדתי באותו מקום.</h2>
          <p>אני ישי, <span className="ltr">B.Sc.</span> במדעי המחשב מהאוניברסיטה הפתוחה, ומורה למתמטיקה ולמדעי המחשב בחטיבה ובתיכון. אני מכיר מקרוב את סגנון המבחנים, ובניתי את הקורסים מסביב לשאלות שחוזרות בהם.</p>
          <p className="fact"><strong><span className="ltr">133,678</span></strong> צפיות בפתרונות שלי ב-Tiktek</p></div>
      </section>
      <Private />
      <section className="zone ask" aria-labelledby="q"><div><h2 id="q">לפני שקונים</h2><Thing art="question" sizes="(max-width:760px) 30vw, 20vw" /></div>
        <div><FaqList items={FAQ.openu.items} /><Link className="btn-line" href="/questions/">לכל השאלות</Link></div></section>
      <Finish />
      <MobileBar href="/openu/" label="לקורסים, מ-349 ₪" />
    </>
  );
}
