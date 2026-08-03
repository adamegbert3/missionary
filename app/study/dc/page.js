import Link from "next/link";
import { dcGroups } from "@/lib/content";

export default function DcIndexPage() {
  return (
    <div className="page-shell">
      <p className="breadcrumb">
        <b>Doctrine &amp; Covenants</b>
      </p>

      <h1 className="chapter-title">Doctrine &amp; Covenants</h1>
      <p className="lede">Section-by-section missionary notes, grouped in tens.</p>

      <div className="link-grid">
        {dcGroups.map((g) => (
          <Link className="link-card" href={`/study/dc/${g.slug}`} key={g.slug}>
            <div className="k">D&amp;C</div>
            <div className="t">{g.label}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
