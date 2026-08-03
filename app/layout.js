import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

export const metadata = {
  title: "Companion — Missionary Study Guide",
  description: "Preach My Gospel and Book of Mormon chapter breakdowns for missionary study.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
