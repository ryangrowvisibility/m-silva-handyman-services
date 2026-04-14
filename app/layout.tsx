import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "M Silva Handyman Services | Tile, Remodeling & Home Repair — Stockton, CA",
  description: "Manuel Silva brings 20+ years of spotless craftsmanship to bathroom remodels, kitchen renovations, tile installation, and home repair in Stockton, CA. Free estimates. Se habla español.",
  openGraph: {
    title: "M Silva Handyman Services | Stockton's Trusted Tile & Remodeling Expert",
    description: "20 years of spotless craftsmanship. Bathroom remodels, kitchen renovations, tile installation & more. Free estimates. Se habla español. Serving Stockton, CA.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
