import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import { StoreProvider } from "@/components/StoreProvider";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "The Iconic Bags | Structured Totes, Crossbodies & Clutches",
    template: "%s | The Iconic Bags",
  },
  description:
    "Discover architectural structured totes, everyday crossbodies, sculpted shoulder bags, and evening clutches from The Iconic Bags. Free shipping across India.",
  openGraph: {
    title: "The Iconic Bags | Structured Totes, Crossbodies & Clutches",
    description:
      "Architectural silhouettes crafted for modern wardrobes. Free shipping across India.",
    type: "website",
    siteName: "The Iconic Bags",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-palette="sage-cream"
      className={`${fraunces.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen bg-blush text-ink font-sans antialiased">
        <StoreProvider>
          <AppShell>{children}</AppShell>
        </StoreProvider>
      </body>
    </html>
  );
}
