import { notFound } from "next/navigation";
import { bookOfMormonBooks, getBook, studySheets } from "@/lib/content";
import StudySheetView from "@/components/StudySheetView";
import ComingSoon from "@/components/ComingSoon";

export function generateStaticParams() {
  return bookOfMormonBooks.map((b) => ({ book: b.slug }));
}

export default async function StudySheetPage({ params }) {
  const { book } = await params;
  const bookInfo = getBook(book);

  if (!bookInfo) {
    notFound();
  }

  const data = studySheets[book];

  if (!data) {
    return <ComingSoon bookName={bookInfo.name} bookSlug={bookInfo.slug} />;
  }

  return <StudySheetView data={data} />;
}
