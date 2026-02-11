import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Create your Todo-App",
  description: "Wir testen und schreiben eine Todo",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0f172a] text-slate-200 min-h-screen flex flex-col`}
      >
        <Navbar />
        {/* 'grow' sorgt dafür, dass der Inhalt den Platz füllt */}
        <main className="grow flex flex-col items-center justify-start py-10 px-4 bg-blue-100/60">
          {children}
        </main>
      </body>
    </html>
  );
}
