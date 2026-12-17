"use client";
import { useEffect, useRef, useState } from "react";
import { Check } from "./bits";

// שאלה לדוגמה שנכתבה לאתר. [לאישור] של ישי: הנוסח והניקוד.
const STEPS = [
  { why: "קודם n, תמיד", math: "n = 3 · 11 = 33", pts: 5 },
  { why: "עכשיו פי של n", math: "φ = 2 · 10 = 20", pts: 5 },
  { why: "מחפשים d עם שארית 1", math: "3 · 7 = 21,  d = 7", pts: 8 },
  { why: "ורק בסוף מצפינים", math: "4³ mod 33 = 31", pts: 7 },
];

export function Solve() {
  const zone = useRef<HTMLElement>(null);
  const [done, setDone] = useState(STEPS.length);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const read = () => {
      raf = 0;
      const r = zone.current!.getBoundingClientRect(), tall = r.height > innerHeight * 1.6;
      const p = tall ? -r.top / (r.height - innerHeight) : (innerHeight * 0.55 - r.top) / (r.height * 0.62);
      setDone(Math.max(0, Math.min(STEPS.length, Math.floor(p * (STEPS.length + 0.6) + 0.2))));
    };
    const on = () => { raf ||= requestAnimationFrame(read); };
    read();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);
  const score = STEPS.slice(0, done).reduce((n, s) => n + s.pts, 0);
  return (
    <section className="solve" ref={zone} aria-labelledby="solve-h">
      <div className="solve-in">
        <div className="solve-text">
          <h2 id="solve-h">ככה נראית שיטה.</h2>
          <p>לכל סוג שאלה במבחן יש סדר פעולות קבוע. לומדים אותו פעם אחת, ובמבחן עובדים לפיו.</p>
          <p className="score" aria-hidden="true"><strong>{score}</strong><span>מתוך 25<br />נקודות</span></p>
        </div>
        <div className="sheet">
          <p className="q"><b>שאלה לדוגמה, RSA</b><b>25 נקודות</b></p>
          <p>נתון: <span className="ltr">p = 3, q = 11, e = 3</span>. מצאו את המפתח הפרטי, והצפינו את <span className="ltr">m = 4</span>.</p>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.math} data-on={i < done || undefined}>
                <span className="hand w">{s.why}</span><span className="hand m"><span className="ltr">{s.math}</span></span>
                <span className="hand pt"><span className="ltr">{s.pts}</span><Check /><span className="sr-only"> נקודות</span></span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
