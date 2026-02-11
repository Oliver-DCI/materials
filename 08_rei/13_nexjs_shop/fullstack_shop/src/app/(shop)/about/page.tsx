import {
  Heart,
  TreePine,
  Globe,
  ShieldCheck,
  Coffee,
  Users,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* 1. Hero Sektion: Die Vision */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-slate-900">
        <img
          src="https://images.unsplash.com/photo-1448375240586-882707db888b?q=80&w=2000"
          alt="Nebeliger Regenwald"
          className="absolute inset-0 w-full h-full object-cover opacity-50 shadow-2xl"
        />
        <div className="relative z-10 text-center px-6">
          <span className="text-emerald-400 font-bold uppercase tracking-widest mb-4 block">
            Unsere Mission
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6">
            Mehr als nur{" "}
            <span className="text-emerald-500 text-shadow-glow">Kaffee.</span>
          </h1>
          <p className="text-slate-200 text-xl max-w-2xl mx-auto leading-relaxed">
            Wir schützen, was wir lieben. Gemeinsam bewahren wir die Lunge
            unserer Erde und unterstützen Kaffeebauern weltweit.
          </p>
        </div>
      </section>

      {/* 2. Die Drei Säulen */}
      <section className="py-24 container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="text-center group">
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-500">
              <TreePine size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-800">
              Regenwaldschutz
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Pro verkauftem Caffee Maker investieren wir direkt in
              Aufforstungsprojekte in Brasilien und Äthiopien. Wir kaufen
              Flächen auf, um sie vor der Rodung zu schützen.
            </p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-500 group-hover:text-white transition-all duration-500">
              <Globe size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-800">
              Globaler Import
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Wir beziehen unsere Rohstoffe direkt aus Südamerika und Afrika.
              Ohne Zwischenhändler, dafür mit direktem Kontakt zu den
              Kooperativen vor Ort.
            </p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500">
              <ShieldCheck size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-slate-800">
              100% Ökologisch
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Vom Anbau bis zur Verpackung: Unsere gesamte Kette ist plastikfrei
              und biologisch zertifiziert. Nachhaltigkeit ist bei uns kein
              Trend, sondern Standard.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Story Sektion: Tiefgang */}
      <section className="bg-slate-50 py-24 border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="md:w-1/2">
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000"
                  alt="Kaffeebohnen"
                  className="rounded-[3rem] shadow-2xl z-10 relative"
                />
                <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-emerald-500 rounded-full -z-0 hidden md:block opacity-20 animate-pulse"></div>
              </div>
            </div>
            <div className="md:w-1/2 space-y-8">
              <h2 className="text-4xl font-bold text-slate-900 leading-tight">
                Warum Tradefair für uns <br />
                <span className="text-emerald-600 italic">alles bedeutet.</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Als wir in Hamburg starteten, war uns eines klar: Wir wollen
                nicht nur ein weiteres Unternehmen sein, das Ressourcen
                verbraucht. Wir wollen ein Unternehmen sein, das gibt.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-emerald-100 p-1 rounded-full text-emerald-600">
                    ✓
                  </div>
                  <p className="text-slate-700 font-medium">
                    Gerechte Entlohnung über dem Weltmarktpreis.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-emerald-100 p-1 rounded-full text-emerald-600">
                    ✓
                  </div>
                  <p className="text-slate-700 font-medium">
                    Schutz von über 500 Hektar Regenwald pro Jahr.
                  </p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-emerald-100 p-1 rounded-full text-emerald-600">
                    ✓
                  </div>
                  <p className="text-slate-700 font-medium">
                    Unterstützung lokaler Schulen in den Anbauregionen.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Team / Community Section */}
      <section className="py-24 container mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-16 text-slate-800">
          Was uns antreibt
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="text-4xl font-extrabold text-emerald-600 mb-2">
              10+
            </div>
            <p className="text-slate-500 uppercase tracking-widest text-xs">
              Partnerländer
            </p>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-emerald-600 mb-2">
              100%
            </div>
            <p className="text-slate-500 uppercase tracking-widest text-xs">
              Fair gehandelt
            </p>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-emerald-600 mb-2">
              0%
            </div>
            <p className="text-slate-500 uppercase tracking-widest text-xs">
              Plastikanteil
            </p>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-emerald-600 mb-2">
              ∞
            </div>
            <p className="text-slate-500 uppercase tracking-widest text-xs">
              Leidenschaft
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-emerald-600 text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-6">Werde Teil der Bewegung</h2>
          <p className="text-emerald-100 mb-10 max-w-xl mx-auto">
            Jede Tasse Kaffee und jedes Zubehörteil trägt dazu bei, unseren
            Planeten ein Stück grüner zu machen.
          </p>
          <a
            href="/produkte"
            className="bg-white text-emerald-600 px-10 py-4 rounded-full font-bold hover:bg-slate-100 transition-all shadow-xl"
          >
            Jetzt nachhaltig shoppen
          </a>
        </div>
      </section>
    </div>
  );
}
