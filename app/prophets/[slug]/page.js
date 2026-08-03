import { notFound } from "next/navigation";
import { prophets } from "@/lib/content";
import ProphetView from "@/components/ProphetView";

export function generateStaticParams() {
  return prophets.map((p) => ({ slug: p.slug }));
}

export default async function ProphetPage({ params }) {
  const { slug } = await params;
  const prophet = prophets.find((p) => p.slug === slug);

  if (!prophet) {
    notFound();
  }

  return <ProphetView prophet={prophet} />;
}
