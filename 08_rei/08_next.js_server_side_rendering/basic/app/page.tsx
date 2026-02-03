import Link from "next/link";

export default async function Home() {
  return (
    <div className="p-20 text-center">
      <h2 className="text-5xl font-extrabold mb-4">
        Willkommen in der <span className="text-amber-500">Entwicklung</span>
      </h2>
      <p className="text-slate-400 max-w-md mx-auto mb-8">
        Erforsche die Welt von Next.js
      </p>
      <div className="border border-slate-200 p-6 rounded-xl bg-white flex justify-around shadow-2xl">
        <Link
          href="/post"
          className="bg-amber-600 hover:bg-amber-500 px-6 py-3 rounded-full font-bold transition"
        >
          Posts with search
        </Link>
        <Link
          href="/todo"
          className="bg-amber-600 hover:bg-amber-500 px-6 py-3 rounded-full font-bold transition"
        >
          Todos with search
        </Link>
      </div>
    </div>
  );
}
