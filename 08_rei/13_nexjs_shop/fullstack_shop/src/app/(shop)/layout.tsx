import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ### Der Header ist jetzt auf allen Shop-Seiten sichtbar */}
      <Header />

      <main className="grow">{children}</main>

      {/* ### Der Hamburg-Footer am Ende jeder Seite */}
      <Footer />
    </div>
  );
}
