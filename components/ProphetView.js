export default function ProphetView({ prophet }) {
  const { name, order, sections, legacy } = prophet;

  return (
    <div className="page-shell">
      <p className="breadcrumb">
        Prophets &rsaquo; <b>{name}</b>
      </p>

      <h1 className="chapter-title">
        {name} {order && <span style={{ color: "var(--ink-soft)", fontWeight: 400 }}>— {order}th President</span>}
      </h1>

      {sections.map((s) => (
        <section className="block" key={s.heading}>
          <h2>{s.heading}</h2>
          <ul className="field-list">
            {s.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
          {s.note && <div className="callout">{s.note}</div>}
        </section>
      ))}

      {legacy && (
        <div className="glance">
          <b>Legacy in a nutshell — </b>
          {legacy.intro}
          <ul className="field-list" style={{ marginTop: "0.8rem" }}>
            {legacy.items.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
