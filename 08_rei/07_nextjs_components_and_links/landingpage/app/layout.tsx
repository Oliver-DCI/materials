import Footer from "@/components/Footer";
import "./globals.css";
import Header from "@/components/Header";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-900 ">
        <Header />

        {/* main sorgt dafür, dass dieser Bereich den restlichen Platz einnimmt */}
        <main className="grow">
          {/*  ######## 2
         ==>  Ebene 2 (Main/Children): Das "Herzstück". Hier landet der Inhalt der page.tsx. 
         ==> Dank grow füllt dieser Bereich den gesamten verfügbaren Platz aus.
        */}

          {/* #### Ebene 3
          ==> Ebene 3 (Routing): Wenn sie im Header auf einen Link klicken, tauscht Next.js nur das aus, was innerhalb von {children} liegt. 
           */}
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}
