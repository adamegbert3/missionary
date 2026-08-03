import Link from "next/link";
import BookRail from "./BookRail";

export default function StudySheetView({ data }) {
  const { slug, name, oneSentence, whyMissionariesCare, cheatSheet, themes, stories, trickyPassages, teachingIdeas, goToVerses, inField, takeaway } = data;

  return (
    <div className="page-shell">
      <p className="breadcrumb">
        Book of Mormon &rsaquo; <b>{name}</b>
      </p>

      <BookRail currentSlug={slug} />

      <h1 className="chapter-title">{name} at a Glance</h1>
      <p className="lede">{oneSentence}</p>

      {whyMissionariesCare && (
        <section className="block">
          <h2>Why missionaries care</h2>
          <ul className="field-list">
            {whyMissionariesCare.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </section>
      )}

      {cheatSheet && cheatSheet.length > 0 && (
        <div className="breakdown-card">
          <h2>Chapter-by-chapter cheat sheet</h2>
          <dl>
            {cheatSheet.map((row) => (
              <div className="breakdown-row" key={row.section}>
                <dt>
                  <span className="section-badge">{row.section}</span>
                </dt>
                <dd>
                  <div>{row.what}</div>
                  <div style={{ marginTop: "0.4rem", color: "var(--accent)" }}>{row.highlight}</div>
                  <div style={{ marginTop: "0.4rem", color: "var(--ink-soft)", fontStyle: "italic" }}>
                    If it seems confusing: {row.ifConfusing}
                  </div>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      )}

      {themes && themes.length > 0 && (
        <section className="block">
          <h2>Themes you'll reuse all year</h2>
          <table className="themes">
            <thead>
              <tr>
                <th>Theme</th>
                <th>Where else</th>
                <th>Missionary application</th>
              </tr>
            </thead>
            <tbody>
              {themes.map((row) => (
                <tr key={row.theme}>
                  <td>{row.theme}</td>
                  <td>{row.where}</td>
                  <td>{row.use}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {stories && stories.length > 0 && (
        <section className="block">
          <h2>Ready-to-tell supporting stories</h2>
          <ul className="field-list">
            {stories.map((s) => (
              <li key={s.title}>
                <b>{s.title}</b> — {s.body}
              </li>
            ))}
          </ul>
        </section>
      )}

      {trickyPassages && trickyPassages.length > 0 && (
        <section className="block">
          <h2>Teaching tips for tricky passages</h2>
          <table className="themes">
            <thead>
              <tr>
                <th>Passage</th>
                <th>Potential hang-up</th>
                <th>Simplest explanation</th>
              </tr>
            </thead>
            <tbody>
              {trickyPassages.map((row) => (
                <tr key={row.passage}>
                  <td>{row.passage}</td>
                  <td>{row.hangUp}</td>
                  <td>{row.explanation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {teachingIdeas && teachingIdeas.length > 0 && (
        <section className="block">
          <h2>Teaching ideas</h2>
          <ul className="field-list">
            {teachingIdeas.map((idea) => (
              <li key={idea.title}>
                <b>{idea.title}</b> — {idea.body}
              </li>
            ))}
          </ul>
        </section>
      )}

      {goToVerses && goToVerses.length > 0 && (
        <section className="block">
          <h2>Go-to verses</h2>
          <table className="themes">
            <thead>
              <tr>
                <th>Verse</th>
                <th>Topic</th>
                <th>Why it's useful</th>
              </tr>
            </thead>
            <tbody>
              {goToVerses.map((row) => (
                <tr key={row.verse}>
                  <td>{row.verse}</td>
                  <td>{row.topic}</td>
                  <td>{row.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {inField && inField.length > 0 && (
        <section className="block">
          <h2>Using this sheet in the field</h2>
          <ul className="field-list">
            {inField.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </section>
      )}

      {takeaway && <div className="callout">{takeaway}</div>}

      <div className="chapter-nav">
        <Link href="/">&larr; Home</Link>
        <span />
      </div>
    </div>
  );
}
