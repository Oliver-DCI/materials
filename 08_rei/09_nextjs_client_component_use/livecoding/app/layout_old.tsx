import "./globals.css";
import "../styles/dashboard.css";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  FileText,
  CheckSquare,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "API Dashboard",
  description: "Modern API Dashboard mit Next.js",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body className="bg-slate-100">
        <div className="flex min-h-screen">
          {/* Sidebar */}
          <aside className="w-64 bg-slate-900 text-slate-100 flex flex-col px-6 py-8">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-10 ">
              <Sparkles className="text-indigo-400" />
              <span className="text-lg font-semibold">API Dashboard</span>
            </div>

            {/* Navigation */}
            <nav className="flex flex-col gap-6 text-lg">
              <Link
                href="/"
                className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-800 transition"
              >
                <LayoutDashboard size={18} />
                Overview
              </Link>

              <Link
                href="/users"
                className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-800 transition"
              >
                <Users size={20} />
                Users
              </Link>

              <Link
                href="/posts"
                className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-800 transition"
              >
                <FileText size={20} />
                Posts
              </Link>

              <Link
                href="/todos"
                className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-800 transition"
              >
                <CheckSquare size={20} />
                Todos
              </Link>

              <Link
                href="/pokemons"
                className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-slate-800 transition"
              >
                <Sparkles size={20} />
                Pokemons
              </Link>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-8">{children}</main>
        </div>
      </body>
    </html>
  );
}

/* import "./globals.css";
import "../styles/dashboard.css";
import Link from "next/link";

export const metadata = {
  title: "API Dashboard",
  description: "Dashboard für verschiedene APIs",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>
        <div className="app-layout">
          <aside className="sidebar">
            <h2 className="logo">Dashboard</h2>
            <nav>
              <Link href="/">Overview</Link>
              <Link href="/users">Users</Link>
              <Link href="/posts">Posts</Link>
              <Link href="/todos">Todos</Link>
              <Link href="/pokemons">Pokemons</Link>
            </nav>
          </aside>

          <main className="content">{children}</main>
        </div>
      </body>
    </html>
  );
}
 */
/* import "./globals.css";
import "../styles/dashboard.css";


export const metadata = {
  title: "API Dashboard",
  description: "Dashboard für verschiedene APIs",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>
        <header className="header">
          <h1>API Dashboard</h1>

          <nav>
            <a href="/">Dashboard</a>
            <a href="/users">Users</a>
          </nav>
        </header>

        <main className="container">{children}</main>

        <footer className="footer">
          <small>© 2026 API Dashboard</small>
        </footer>
      </body>
    </html>
  );
}
 */
