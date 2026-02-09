import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const hkGrotesk = localFont({
  src: "../fonts/HkGrotesk.ttf",
  variable: "--font-hk-grotesk",
  display: "swap",
});

const marcellus = localFont({
  src: "../fonts/Marcellus.ttf",
  variable: "--font-marcellus",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bretagne Locations - Biens immobiliers neufs en Finistère",
  description:
    "Découvrez nos biens immobiliers neufs en Bretagne. Maisons et appartements de qualité dans le Finistère, proche de la mer et des commodités.",
  keywords: [
    "immobilier",
    "Bretagne",
    "Finistère",
    "location",
    "maison neuve",
    "appartement neuf",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${hkGrotesk.variable} ${marcellus.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
