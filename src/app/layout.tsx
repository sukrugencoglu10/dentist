import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import JsonLd from "@/components/seo/JsonLd";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.dtumutdemir.com"),
  title: {
    default:
      "Dt. Umut Demir | Yeniköy Diş Kliniği - İmplant, Ortodonti, Estetik Diş Hekimliği",
    template: "%s | Dt. Umut Demir Diş Kliniği",
  },
  description:
    "Yeniköy, İstanbul'da Dt. Umut Demir diş kliniği. İmplant, ortodonti, diş beyazlatma, zirkonyum kaplama ve estetik diş hekimliği hizmetleri. Ücretsiz muayene için randevu alın.",
  keywords: [
    "diş hekimi yeniköy",
    "implant istanbul",
    "ortodonti yeniköy",
    "diş beyazlatma",
    "zirkonyum kaplama",
    "estetik diş hekimliği",
    "dt umut demir",
    "yeniköy diş kliniği",
    "sarıyer diş hekimi",
    "istanbul diş implant",
  ],
  authors: [{ name: "Dt. Umut Demir" }],
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: "Dt. Umut Demir Diş Kliniği",
    title: "Dt. Umut Demir | Yeniköy Diş Kliniği",
    description:
      "Yeniköy, İstanbul'da uzman diş hekimliği hizmetleri. İmplant, ortodonti, diş beyazlatma ve daha fazlası.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Dt. Umut Demir Diş Kliniği",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: { index: true, follow: true },
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {process.env.NEXT_PUBLIC_GTM_ID && (
          <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID} />
        )}
        <JsonLd />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
