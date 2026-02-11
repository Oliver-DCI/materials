// src/app/(dashboard)/layout.tsx
import Link from "next/link";
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar oder Admin-Header */}
      <aside className="w-64 bg-gray-900 text-white p-6">
        <h2 className="text-xl font-bold mb-8">Admin Panel</h2>
        <nav className="flex flex-col gap-4">
          <Link href="/admin/produkte">Warenbestand</Link>
          <Link href="/admin/users">Benutzer</Link>
          <Link href="/" className="mt-10 text-gray-400 text-sm">
            ← Zurück zum Shop
          </Link>
        </nav>
      </aside>
      <main className="flex-1 p-8 text-black">{children}</main>
    </div>
  );
}
