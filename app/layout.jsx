import "./globals.css";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage" });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-dm" });

export const metadata = {
  title: "Alexandra Marasigan – Web Developer",
  description: "Web developer in Makati City building fast websites and dashboards with React, Next.js, PHP and MySQL. Open to full-time roles and freelance projects.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-bg font-sans text-[17px] text-ink antialiased">{children}</body>
    </html>
  );
}
