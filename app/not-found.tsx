import Link from "next/link";
import { Check, Thing } from "@/components/bits";
export default function NotFound() {
  return <section className="qhero" data-hero><div><h1>404</h1><p className="lead">העמוד הזה לא נמצא במחברת.</p><p className="row"><Link className="btn" href="/"><Check draw />לדף הבית</Link><Link className="btn-line" href="/openu/">לקורסים</Link></p></div><Thing art="bug" eager sizes="40vw" /></section>;
}
