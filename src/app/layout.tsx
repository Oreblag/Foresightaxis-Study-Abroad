import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import ClientBody from "./ClientBody";
import Script from "next/script";
import { ReduxProvider } from '@/lib/redux/provider';
import Navbar from '@/components/layout/navbar';
import Footer from '@/components/layout/footer';

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Foresight Axis - Your Gateway to Global Education",
  description: "Leading study abroad consultancy helping students achieve their international education dreams. Expert guidance for university applications, visa assistance, and career placement.",
  keywords: "study abroad, international education, university applications, visa assistance, scholarships, student placement",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <Script
          crossOrigin="anonymous"
          src="//unpkg.com/same-runtime/dist/index.global.js"
        />
      </head>
      <body suppressHydrationWarning className="font-sans antialiased">
        <ClientBody>
          <ReduxProvider>
            <div className="min-h-screen flex flex-col">
              <Navbar />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
          </ReduxProvider>
        </ClientBody>
      </body>
    </html>
  );
}