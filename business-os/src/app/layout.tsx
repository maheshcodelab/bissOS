import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BusinessOS – AI-Powered Business Management",
    template: "%s | BusinessOS",
  },
  description:
    "Manage your entire business from one platform. Inventory, billing, accounting, customers, suppliers, and AI-powered insights for Indian small businesses.",
  keywords: [
    "business management",
    "inventory",
    "billing",
    "GST",
    "POS",
    "accounting",
    "kirana store",
    "retail management",
    "AI business",
    "Vyapar alternative",
  ],
  authors: [{ name: "BusinessOS" }],
  creator: "BusinessOS",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "BusinessOS – AI-Powered Business Management",
    description:
      "Complete business management platform for Indian small businesses.",
    siteName: "BusinessOS",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            richColors
            closeButton
            duration={4000}
          />
        </Providers>
      </body>
    </html>
  );
}
