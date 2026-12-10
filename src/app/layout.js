import { Cormorant_Garamond, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const handFont = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-hand",
  display: "swap",
});

export const metadata = {
  title: "KALASPARSH — Where Imagination Finds Its Canvas",
  description:
    "Official digital exhibition space for KALASPARSH, the college art club — showcasing student artworks, workshops, exhibitions, and creative minds.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} ${handFont.variable} scroll-smooth`}
    >
      <body className="bg-warmwhite text-ink font-sans antialiased selection:bg-watercolor/20 selection:text-ink overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
