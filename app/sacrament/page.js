import { sacramentPrayers } from "@/lib/content";

export default function SacramentPage() {
  return (
    <div className="page-shell">
      <p className="breadcrumb">
        <b>Sacrament Prayers</b>
      </p>

      <h1 className="chapter-title">Sacrament Prayers</h1>
      <p className="lede">The exact wording, word for word — good to have on hand when you're asked to say one unexpectedly.</p>

      <section className="block">
        <h2>Blessing on the bread</h2>
        <p className="lede">{sacramentPrayers.bread}</p>
      </section>

      <section className="block">
        <h2>Blessing on the water</h2>
        <p className="lede">{sacramentPrayers.water}</p>
      </section>
    </div>
  );
}
