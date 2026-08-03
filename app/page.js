import Link from "next/link";

export default function Home() {
  return (
    <div className="page-shell">
      <div className="home-hero">
        <h1>Companion</h1>
        <p>
          A study companion for missionaries — built to sit beside your scriptures, not replace them.
          Chapter cheat sheets, teaching helps, talk outlines, and more, all in one consistent place.
        </p>
      </div>

      <div className="link-grid">
        <Link className="link-card" href="/study/1-nephi">
          <div className="k">Study Sheet</div>
          <div className="t">1 Nephi</div>
        </Link>
        <Link className="link-card" href="/study/words-of-mormon">
          <div className="k">Study Sheet</div>
          <div className="t">Words of Mormon</div>
        </Link>
        <Link className="link-card" href="/study/4-nephi">
          <div className="k">Study Sheet</div>
          <div className="t">4 Nephi</div>
        </Link>
        <Link className="link-card" href="/study/dc">
          <div className="k">Study Sheet</div>
          <div className="t">Doctrine &amp; Covenants</div>
        </Link>
        <Link className="link-card" href="/talks">
          <div className="k">Resource</div>
          <div className="t">I Need a Talk</div>
        </Link>
        <Link className="link-card" href="/sacrament">
          <div className="k">Resource</div>
          <div className="t">Sacrament Prayers</div>
        </Link>
        <Link className="link-card" href="/prophets">
          <div className="k">Resource</div>
          <div className="t">Prophets</div>
        </Link>
        <Link className="link-card" href="/jokes">
          <div className="k">Resource</div>
          <div className="t">Jokes</div>
        </Link>
      </div>
    </div>
  );
}
