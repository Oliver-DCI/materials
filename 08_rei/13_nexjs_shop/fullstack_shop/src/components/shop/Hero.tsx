import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative h-[70vh] flex items-center justify-center text-white overflow-hidden">
      {/* Hintergrundbild mit Zoom-Effekt */}
      <div
        className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-[20s] scale-105 animate-slow-zoom"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=2070')",
        }}
      >
        {/* Overlay für bessere Text-Lesbarkeit */}
        <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/40 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <span className="uppercase tracking-widest text-sm font-semibold text-orange-400 mb-4 block">
          Premium Coffee Equipment
        </span>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Perfekter Kaffeegenuss <br />
          <span className="text-orange-500">für dein Zuhause</span>
        </h1>
        <p className="text-lg md:text-xl mb-10 text-gray-200 max-w-2xl mx-auto">
          Von Profi-Maschinen bis zu handverlesenen Bohnen – wir haben alles,
          was das Barista-Herz begehrt. Starte deinen Morgen wie ein Profi.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/product"
            className="bg-orange-600 hover:bg-orange-700 px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:scale-105 shadow-lg"
          >
            Jetzt Shoppen
          </Link>
          <Link
            href="/register"
            className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 px-8 py-4 rounded-xl font-bold text-lg transition-all"
          >
            Konto erstellen
          </Link>
        </div>
      </div>
    </section>
  );
}
