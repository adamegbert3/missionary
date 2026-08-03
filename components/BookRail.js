import Link from "next/link";
import { bookOfMormonBooks } from "@/lib/content";

export default function BookRail({ currentSlug }) {
  return (
    <div className="book-rail">
      {bookOfMormonBooks.map((b) =>
        b.slug === currentSlug ? (
          <span key={b.slug} className="here">
            {b.name}
          </span>
        ) : (
          <Link key={b.slug} href={`/study/${b.slug}`}>
            {b.name}
          </Link>
        )
      )}
    </div>
  );
}
