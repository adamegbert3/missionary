import { talkThemes } from "@/lib/content";

export default function TalksPage() {
  return (
    <div className="page-shell">
      <p className="breadcrumb">
        <b>I Need a Talk</b>
      </p>

      <h1 className="chapter-title">I Need a Talk</h1>
      <p className="lede">
        Asked to speak with no notice? Pick a theme below — each has main points, scriptures, and
        conference talks ready to build on.
      </p>

      {talkThemes.map((theme) => (
        <div className="breakdown-card" key={theme.number} style={{ marginBottom: "1.6rem" }}>
          <h2>
            {theme.number}. {theme.title}
          </h2>

          <div style={{ marginBottom: "1rem" }}>
            <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-soft)", marginBottom: "0.5rem" }}>
              Main points
            </p>
            <ul className="field-list">
              {theme.mainPoints.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </div>

          <div style={{ marginBottom: "1rem" }}>
            <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-soft)", marginBottom: "0.5rem" }}>
              Scriptures
            </p>
            <ul className="field-list">
              {theme.scriptures.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <p style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-soft)", marginBottom: "0.5rem" }}>
              General conference talks
            </p>
            <ul className="field-list">
              {theme.talks.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}
