import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import AuthProvider from "@/components/providers/AuthProvider"; // Musst du erstellen!
import "@/models/index";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MyTools | Todo-App",
  description: "Professionelles Todo-Management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#020617] text-slate-200 min-h-screen flex flex-col`}
      >
        {/* AuthProvider umschließt die gesamte App */}
        <AuthProvider>
          <Navbar />

          {/* WICHTIG: 
            Entferne 'items-center' und 'bg-blue-100', wenn du 
            ein einheitliches dunkles Admin-Panel willst. 
          */}
          <main className="grow flex flex-col">{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
