import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

export const metadata: Metadata = {
  title: "Create Next App",
  description: "Ich lerne Nextjs, super",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
        <header className="p-8 bg-slate-800">logo </header>
        <main className="min-h-screen bg-gray-100">{children}</main>
        <footer className="p-5 bg-slate-800">@mein Projekt</footer>
      </body>
    </html>
  );
}
