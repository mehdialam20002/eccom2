import type { Metadata } from "next";
import { Hind, Tiro_Devanagari_Hindi } from "next/font/google";

import "./globals.css";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { StoreProvider } from "@/components/providers/store-provider";
import { buildMetadata } from "@/lib/metadata";

const serif = Tiro_Devanagari_Hindi({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
});

const sans = Hind({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = buildMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${serif.variable} ${sans.variable} bg-[var(--color-cream)] text-[var(--color-ink)] antialiased`}>
        <StoreProvider>
          <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(18,78,102,0.16),_transparent_26%),radial-gradient(circle_at_top_right,_rgba(116,141,146,0.2),_transparent_24%),radial-gradient(circle_at_bottom,_rgba(33,42,49,0.08),_transparent_18%),linear-gradient(180deg,#ebe9e1_0%,#dde1dc_48%,#ebe9e1_100%)]">
            <SiteHeader />
            <main>{children}</main>
            <SiteFooter />
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}
