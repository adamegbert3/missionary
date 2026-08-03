import Link from "next/link";
import DcRail from "./DcRail";

export default function DcGroupView({ group }) {
  const { slug, label, sections, summary } = group;

  return (
    <div className="page-shell">
      <p className="breadcrumb">
        Doctrine &amp; Covenants &rsaquo; <b>{label}</b>
      </p>

      <DcRail currentSlug={slug} />

      <h1 className="chapter-title">{label}</h1>

      {sections.map((s) => (
        <div className="breakdown-card" key={s.number} style={{ marginBottom: "1.4rem" }}>
          <h2>
            <span className="section-badge" style={{ marginRight: "0.6rem" }}>
              {s.number}
            </span>
            {s.title}
          </h2>
          <p className="lede" style={{ fontSize: "0.96rem", marginTop: "0.8rem" }}>{s.whatItsAbout}</p>

          {s.keyThemes && s.keyThemes.length > 0 && (
            <>
              <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-soft)", margin: "0.9rem 0 0.5rem" }}>
                Key themes
              </p>
              <ul className="field-list">
                {s.keyThemes.map((t, i) => (
                  <li key={i}>{t}</li>
                ))}
              </ul>
            </>
          )}

          <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-soft)", margin: "0.9rem 0 0.5rem" }}>
            Missionary insights
          </p>
          <ul className="field-list">
            {s.missionaryInsights.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>

          {s.extraNotes && s.extraNotes.length > 0 && (
            <>
              <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-soft)", margin: "0.9rem 0 0.5rem" }}>
                Extra notes
              </p>
              <ul className="field-list">
                {s.extraNotes.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      ))}

      {summary && summary.table && summary.table.length > 0 && (
        <section className="block">
          <h2>Key missionary themes in this range</h2>
          <table className="themes">
            <thead>
              <tr>
                <th>Theme</th>
                <th>Key verses</th>
                <th>Application</th>
              </tr>
            </thead>
            <tbody>
              {summary.table.map((row, i) => (
                <tr key={i}>
                  <td>{row.theme}</td>
                  <td>{row.verses}</td>
                  <td>{row.application}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {summary && summary.lines && summary.lines.length > 0 && (
        <section className="block">
          <h2>Missionary themes in these sections</h2>
          <ul className="field-list">
            {summary.lines.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </section>
      )}

      <div className="chapter-nav">
        <Link href="/study/dc">&larr; All D&amp;C sections</Link>
        <span />
      </div>
    </div>
  );
}
