import { Cuprum, Staatliches } from "next/font/google";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import "./globals.scss";

const cuprumFont = Cuprum({
  variable: "--font-cuprum",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

const staatlichesFont = Staatliches({
  variable: "--font-staatliches",
  weight: "400",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      className={`${cuprumFont.variable} ${staatlichesFont.variable}`}
    >
      <body className="body">
        <Header />
        <div className="page">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
