import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import { getHeroBioText, SITE } from "@/lib/constants";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

const description = getHeroBioText();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: SITE.title,
  description,
  applicationName: SITE.title,
  icons: {
    icon: [{ url: SITE.ogImage, type: "image/jpeg", sizes: "any" }],
    apple: [{ url: SITE.ogImage, type: "image/jpeg" }],
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: SITE.title,
    title: SITE.title,
    description,
    images: [
      {
        url: SITE.ogImage,
        width: 800,
        height: 800,
        alt: `${SITE.name} — ${SITE.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description,
    images: [SITE.ogImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`dark ${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-background font-body text-on-surface antialiased">
        {children}
      </body>
    </html>
  );
}
