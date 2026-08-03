import Link from "next/link";
import { dcGroups } from "@/lib/content";

export default function DcRail({ currentSlug }) {
  return (
    <div className="book-rail">
      {dcGroups.map((g) =>
        g.slug === currentSlug ? (
          <span key={g.slug} className="here">
            {g.label}
          </span>
        ) : (
          <Link key={g.slug} href={`/study/dc/${g.slug}`}>
            {g.label}
          </Link>
        )
      )}
    </div>
  );
}
