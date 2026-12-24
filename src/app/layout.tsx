import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import "./globals.css";

// Variable font; the opsz axis lets big headings tighten and small text open up.
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz"],
});

const title = "Nay Ye Lin, Senior Flutter Developer";
const description =
  "Senior Flutter Developer at HTUT, remote from Bangkok. Led HTUT’s move from native to Flutter; three of my Android and iOS apps have passed 100,000 downloads.";

// Vercel sets this to the production domain, custom domains included.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title,
  description,
  openGraph: { title, description, type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} antialiased`}>
      {/* Browser extensions such as ColorZilla add attributes to <body> before
          React loads; without this, dev shows a hydration warning for them. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
