"use client";
import { useState } from "react";
import "./globals.css";
import Aside from "@/components/ui/Aside";
import MainHeader from "@/components/ui/MainHeader";

type MainHeaderProps = {
  setIsOpen: (open: boolean) => void;
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Hier definieren wir den Zustand, ob die Sidebar offen ist
  const [isOpen, setIsOpen] = useState(false);
  return (
    <html lang="de" className="h-full">
      <body className="h-full bg-slate-50 text-slate-900 antialiased">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <Aside isOpen={isOpen} setIsOpen={setIsOpen} />

          {/* Main Content Area */}
          <main className="flex-1  flex-col min-w-0 lg:pl-64 transition-all duration-300">
            {/* Mobiler Header mit Hamburger-Button */}

            <MainHeader setIsOpen={setIsOpen} />
            {/* Der eigentliche Seiteninhalt */}
            <div className="p-4 lg:p-8">{children}</div>
          </main>
        </div>
      </body>
    </html>
  );
}
