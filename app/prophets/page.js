import Link from "next/link";
import { prophets } from "@/lib/content";

export default function ProphetsIndexPage() {
  return (
    <div className="page-shell">
      <p className="breadcrumb">
        <b>Prophets</b>
      </p>

      <h1 className="chapter-title">Prophets</h1>
      <p className="lede">Getting to know the men who've led the Church — the human side, not just the calling.</p>

      <div className="link-grid">
        {prophets.map((p) => (
          <Link className="link-card" href={`/prophets/${p.slug}`} key={p.slug}>
            <div className="k">{p.order}th President</div>
            <div className="t">{p.name}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
