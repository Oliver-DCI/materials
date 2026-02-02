export default function CuscoPage() {
  return (
    <div className="container mx-auto px-6">
      <h1 className="text-4xl font-bold mb-6 italic text-slate-800 text-center">
        Magisches Cusco: Das Herz der Inkas
      </h1>
      <div className="grid md:grid-cols-2 gap-8">
        <img
          src="https://images.unsplash.com/photo-1557767153-2bdfeccd5224?q=80&w=1035&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          className="rounded-2xl shadow-lg h-400px object-cover"
          alt="Cusco Stadt"
        />
        <div className="flex flex-col justify-center">
          <p className="text-lg text-gray-700 leading-relaxed mb-4">
            Cusco liegt auf 3.400m Höhe und ist die ehemalige Hauptstadt des
            Inka-Reiches. Hier verschmelzen koloniale Architektur und
            Inka-Mauern zu einem einzigartigen Stadtbild.
          </p>
          <ul className="list-disc ml-6 space-y-2 text-slate-600">
            <li>Besuche den Plaza de Armas</li>
            <li>Erkunde die Festung Sacsayhuamán</li>
            <li>Tagesausflug zum Machu Picchu</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
