import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://fertajunindi.vercel.app";
const TITLE = "FERTA JUNINDI — Systems Engineer & Fullstack Developer";
const DESCRIPTION =
  "Systems engineer and fullstack developer based in Indonesia. Portfolio of Ferta Junindi: Tampah, NuansBot, MyRep Pulih, and other selected systems.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Ferta Junindi",
    title: TITLE,
    description: DESCRIPTION,
    images: [
      {
        url: "/poster-2k.jpg",
        alt: "Ferta Junindi — night coding studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/poster-2k.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased selection:bg-primary selection:text-primary-foreground">
        {children}
      </body>
    </html>
  );
}
