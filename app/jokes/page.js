import { jokeCategories } from "@/lib/content";

export default function JokesPage() {
  return (
    <div className="page-shell">
      <p className="breadcrumb">
        <b>Jokes</b>
      </p>

      <h1 className="chapter-title">Jokes</h1>
      <p className="lede">A little morale boost for district meetings, dinner appointments, and long bus rides.</p>

      <div className="book-rail">
        {jokeCategories.map((cat) => (
          <a key={cat.key} href={`#${cat.key}`}>
            {cat.label}
          </a>
        ))}
      </div>

      {jokeCategories.map((cat) => (
        <section className="block" key={cat.key} id={cat.key}>
          <h2>{cat.label}</h2>
          <ul className="field-list">
            {cat.jokes.map((joke, i) => (
              <li key={i}>{joke}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
