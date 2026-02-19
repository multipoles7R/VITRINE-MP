import type { Metadata, Viewport } from "next";
import { Figtree, Red_Hat_Mono } from "next/font/google";
import "./globals.css";
import SiteShell from "../components/SiteShell";
import { StructuredData } from "../components/StructuredData";
import { defaultMetadata, organizationSchema } from "../lib/seo";

const figtree = Figtree({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-red-hat-mono",
  display: "swap",
});

export const metadata: Metadata = defaultMetadata;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <StructuredData data={organizationSchema} />
      </head>
      <body className={`${figtree.variable} ${redHatMono.variable} antialiased`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
