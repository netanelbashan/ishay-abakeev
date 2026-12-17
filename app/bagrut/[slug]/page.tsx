import { CoursePage, meta, params } from "@/components/CoursePage";
import { bySlug } from "@/lib/courses";

export const dynamicParams = false;
export const generateStaticParams = () => params("bagrut");
type P = { params: Promise<{ slug: string }> };
export const generateMetadata = async ({ params }: P) => meta(bySlug((await params).slug));
export default async function Page({ params }: P) { return <CoursePage c={bySlug((await params).slug)} />; }
