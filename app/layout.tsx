import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";

import AppProvider from "@/providers/app-provider";

import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jumbo",
  description: "Jumbo ecommerce",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
