import type { Metadata } from "next";
import { Kanit } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "./components/language";
import { getLocale } from "@/src/i18n/server";

const kanit = Kanit({
  subsets: ["latin", "thai"],
  weight: ["300", "400", "700"],
  variable: "--font-kanit", // กำหนดชื่อตัวแปร CSS
});

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: "EasyKids Robotics",
    icons: { icon: { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" } },
    description: locale === "en" ? "Hands-on coding and robotics courses, workshops and competitions." : "คอร์สเขียนโปรแกรมและหุ่นยนต์ กิจกรรมอบรมและการแข่งขันที่เน้นการลงมือทำ",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  return (
    <html lang={locale} data-scroll-behavior="smooth">
      <body
        className={`${kanit.variable} font-sans antialiased`}
      >
        <LanguageProvider initialLocale={locale}>{children}</LanguageProvider>
      </body>
    </html>
  );
}
