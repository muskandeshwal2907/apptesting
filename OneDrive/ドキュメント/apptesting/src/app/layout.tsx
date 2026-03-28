import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { PageTransition } from "@/components/layout/PageTransition";
import "./globals.css";

export const metadata: Metadata = {
  title: "AETHER | Curated Essentials for Your Cloud Lifestyle",
  description: "AETHER is a premium, curated lifestyle and tech store designed for clarity and purpose in the digital age. Explore our luxury minimalist collection.",
  openGraph: {
    title: "AETHER | Curated Essentials",
    description: "Curated lifestyle and tech for modern living.",
    url: "https://aether-store.vercel.app",
    siteName: "AETHER",
    images: [{ url: "/og-image.jpg" }],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-aether-bg">
        <Header />
        <main className="max-w-[1440px] mx-auto min-h-screen">
          <PageTransition>
            {children}
          </PageTransition>
        </main>
        <BottomNav />
      </body>
    </html>
  );
}
