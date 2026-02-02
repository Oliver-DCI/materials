import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen h-full">
      <header>
        <nav>
          <ul className="p-8 bg-blue-600 text-white flex justify-between">
            <li>
              <Link href="/test/test-1"> test-1</Link>
            </li>
            <li>
              <Link href="/test/test-2">test-2</Link>
            </li>
            <li>
              <Link href="/test/test-3">test3</Link>
            </li>
          </ul>
        </nav>
      </header>
      <main className="grow">
        {/* #### Alle Seiten werden hier gerendert */}
        {children}
      </main>
      <footer>@hallo</footer>
    </div>
  );
}
