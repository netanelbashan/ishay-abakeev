import type { Art } from "@/lib/courses";
import { BASE } from "@/lib/site";

export const Check = ({ draw = false }: { draw?: boolean }) => (
  <svg className="pen" viewBox="0 0 34 28" aria-hidden="true"><path className={draw ? "d" : undefined} pathLength={1} d="M4 15c3 2 5 5 7 9C15 14 21 7 30 3" /></svg>
);

const SIZE: Record<Art, [number, number]> = {
  bug: [1200, 823], calculator: [862, 1200], chest: [1074, 1200], computer: [1004, 1200], graph: [990, 1200],
  lamp: [848, 1200], lock: [853, 1200], question: [619, 1200], rocket: [1132, 1200], snake: [1037, 1200],
};
/** חפץ מהקלמר. תמיד קישוטי: הטקסט לידו אומר את אותו הדבר. */
export function Thing({ art, sizes = "40vw", className, eager = false }: { art: Art; sizes?: string; className?: string; eager?: boolean }) {
  const [w, h] = SIZE[art];
  const small = Math.round(w * Math.min(640 / w, 640 / h));
  return <img className={className} src={`${BASE}/img/${art}.webp`} srcSet={`${BASE}/img/${art}-640.webp ${small}w, ${BASE}/img/${art}.webp ${w}w`} sizes={sizes} width={w} height={h} alt="" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding={eager ? "sync" : "async"} />;
}

/** מספר קורס במשבצות, כמו בשאלון */
export const Num = ({ n }: { n: string }) => <span className="num" role="img" aria-label={n}>{[...n].map((d, i) => <span key={i} aria-hidden="true">{d}</span>)}</span>;

export const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
export const Ext = () => <span className="sr-only"> (נפתח בחלון חדש)</span>;
