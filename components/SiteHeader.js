import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="wordmark">
        Companion
      </Link>
      <nav>
        <Link href="/study/1-nephi">Book of Mormon</Link>
        <Link href="/study/dc">D&amp;C</Link>
        <Link href="/talks">I Need a Talk</Link>
        <Link href="/sacrament">Sacrament</Link>
        <Link href="/prophets">Prophets</Link>
        <Link href="/jokes">Jokes</Link>
      </nav>
    </header>
  );
}
