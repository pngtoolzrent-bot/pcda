import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/hooks/useAuth";

export const metadata: Metadata = {
  title: {
    default: "PCDA — Panagu Community Development Association",
    template: "%s | PCDA",
  },
  description:
    "PCDA empowers the Panagu community through sustainable development projects in Sugarr Village, Madang, Papua New Guinea.",
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://pcda.org.pg"
  ),
  openGraph: {
    type: "website",
    siteName: "PCDA — Panagu Community Development Association",
    locale: "en_PG",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Source+Sans+3:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
