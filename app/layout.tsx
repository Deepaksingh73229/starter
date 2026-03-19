import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layouts/Navbar"
import Footer from "@/components/layouts/Footer"
import StoreProvider from "@/components/wrappers/StoreProvider";
// import { NextAuthProvider } from "@/components/wrappers/Providers";
import { ThemeProvider } from "@/components/wrappers/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Starter Pack",
  description: "This is the starter pack",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* <NextAuthProvider> */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <StoreProvider>
            <Navbar />

            <main className="">
              {children}
            </main>

            <Footer />
          </StoreProvider>
        </ThemeProvider>
        {/* </NextAuthProvider> */}
      </body>
    </html>
  );
}
