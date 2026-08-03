import BookRail from "./BookRail";

export default function ComingSoon({ bookName, bookSlug }) {
  return (
    <div className="page-shell">
      <p className="breadcrumb">
        Book of Mormon &rsaquo; <b>{bookName}</b>
      </p>
      <BookRail currentSlug={bookSlug} />
      <div className="coming-soon">
        <h1 className="chapter-title">{bookName}</h1>
        <p>This study sheet hasn't been loaded in yet — it's next on the list.</p>
      </div>
    </div>
  );
}
