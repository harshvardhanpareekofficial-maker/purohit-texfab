import type { Metadata } from "next";
import { FabricCursor } from "./components/fabric-cursor";
import "./globals.css";

const siteUrl = "https://harshvardhanpareekofficial-maker.github.io/purohit-texfab";

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: "Purohit Texfab | Woven in Ichalkaranji",
    template: "%s | Purohit Texfab",
  },
  description:
    "Purohit Texfab turns cotton and cotton-blend briefs into woven fabric in Ichalkaranji, Maharashtra.",
  icons: {
    icon: `${siteUrl}/brand/purohit-group-symbol.png`,
    shortcut: `${siteUrl}/brand/purohit-group-symbol.png`,
    apple: `${siteUrl}/brand/purohit-group-symbol.png`,
  },
  openGraph: {
    title: "Purohit Texfab | Woven in Ichalkaranji",
    description: "Weave what comes next. Cotton and cotton-blend fabrics from Ichalkaranji.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: `${siteUrl}/og.png`,
        width: 1619,
        height: 971,
        alt: "Purohit Texfab — Weave what comes next",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Purohit Texfab | Woven in Ichalkaranji",
    description: "Weave what comes next. Cotton and cotton-blend fabrics from Ichalkaranji.",
    images: [`${siteUrl}/og.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className="antialiased">
        <FabricCursor />
        {children}
      </body>
    </html>
  );
}
