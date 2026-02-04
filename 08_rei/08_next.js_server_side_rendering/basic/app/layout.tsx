import Link from "next/link";
import "./globals.css"; // Deine Tailwind-Styles

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className="scroll-smooth">
      <body className="bg-slate-950 text-slate-50 min-h-screen flex flex-col antialiased">
        <header className="p-6 border-b border-slate-800 flex justify-between sticky top-0 text-slate-50 bg-slate-700">
          <h1 className="font-bold text-amber-500">Home-App 😐</h1>
          <nav className="space-x-4">
            <Link
              href="/"
              className="hover:text-amber-400 text-lg font-semibold"
            >
              Home
            </Link>

            <Link
              href="/todo"
              className="hover:text-amber-400 text-lg font-semibold"
            >
              Todos
            </Link>
            <Link
              href="/post"
              className="hover:text-amber-400 text-lg font-semibold"
            >
              Posts
            </Link>
            <Link
              href="/pokemons"
              className="hover:text-amber-400 text-lg font-semibold"
            >
              Pokemons
            </Link>
          </nav>
        </header>

        {/* Hier wird die jeweilige page.tsx eingefügt */}
        <main className="grow flex items-center justify-center">
          {children}
        </main>

        <footer className="bg-slate-800 p-4 text-center text-white text-sm">
          © 2026 Next.js Kurs - Tag 3
        </footer>
      </body>
    </html>
  );
}
