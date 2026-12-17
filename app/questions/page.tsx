import type { Metadata } from "next";
import { Check, Thing, ext } from "@/components/bits";
import { FaqList } from "@/components/parts";
import { FAQ, WA_HELLO } from "@/lib/site";

export const metadata: Metadata = { title: "שאלות ותשובות", description: "כמה זמן הגישה, איך משלמים, ואיך קובעים שיעור פרטי. כל התשובות פתוחות." };
const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: Object.values(FAQ).flatMap((g) => g.items).map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };

export default function Questions() {
  return (
    <>
      <section className="qhero" data-hero><div><h1>שאלות.</h1><p className="row">{Object.entries(FAQ).map(([k, g]) => <a className="chip" key={k} href={`#${k}`}>{g.title}</a>)}</p></div><Thing art="question" eager sizes="(max-width:760px) 34vw, 24vw" /></section>
      {Object.entries(FAQ).map(([k, g]) => <section className="zone ask" id={k} key={k}><div><h2>{g.title}</h2></div><div><FaqList items={g.items} /></div></section>)}
      <section className="taste" style={{ ["--c" as string]: "var(--sun)" }}><h2>אפשר פשוט לשאול.</h2><p className="row"><a className="btn" href={WA_HELLO} {...ext}><Check draw />שאלה בוואטסאפ</a></p></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
