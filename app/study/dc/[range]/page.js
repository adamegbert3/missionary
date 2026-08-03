import { notFound } from "next/navigation";
import { dcGroups, getDcGroup } from "@/lib/content";
import DcGroupView from "@/components/DcGroupView";

export function generateStaticParams() {
  return dcGroups.map((g) => ({ range: g.slug }));
}

export default async function DcGroupPage({ params }) {
  const { range } = await params;
  const group = getDcGroup(range);

  if (!group) {
    notFound();
  }

  return <DcGroupView group={group} />;
}
