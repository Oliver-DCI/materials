import {
  HiOutlineClock,
  HiOutlineCurrencyEuro,
  HiOutlineMap,
} from "react-icons/hi";

const PUNO_TOURS = [
  {
    id: 7,
    city: "Puno",
    title: "Uros & Taquile Inseln",
    duration: "1 Tag",
    price: "55€",
    img: "https://images.unsplash.com/photo-1544144554-41d909fadcf3?q=80&w=1074",
  },
  {
    id: 8,
    city: "Puno",
    title: "Sillustani Grabtürme",
    duration: "4 Std.",
    price: "40€",
    img: "https://www.incatrailmachu.com/img/sillustani-archaeological-complex-365.jpg",
  },
];

export default function PunoPage() {
  return (
    <div className="container mx-auto px-6 py-12">
      {/* Intro Sektion */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold mb-6 italic text-blue-900">
          Puno: Stille am <span className="text-blue-600">Titicacasee</span>
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          Auf fast 4.000 Metern Höhe erwartet dich ein magischer Ort. Puno ist
          das Tor zum Titicacasee, dem höchsten schiffbaren See der Welt. Wir
          bringen dich zu den schwimmenden Inseln der Uros und zeigen dir das
          traditionelle Leben auf Taquile. Genieße die absolute Ruhe und das
          tiefblaue Wasser – wir kümmern uns um die Organisation auf Deutsch
          oder Englisch.
        </p>
      </div>

      {/* Touren Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {PUNO_TOURS.map((tour) => (
          <div
            key={tour.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 group"
          >
            <div className="h-64 overflow-hidden text-center">
              <img
                src={tour.img}
                alt={tour.title}
                className="w-full h-full object-cover group-hover:scale-105 transition"
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold mb-4">{tour.title}</h3>
              <div className="flex justify-between items-center text-sm font-semibold">
                <span className="flex items-center gap-1 text-gray-500">
                  <HiOutlineClock className="text-blue-500" /> {tour.duration}
                </span>
                <span className="text-slate-900 bg-gray-100 px-3 py-1 rounded-lg">
                  {tour.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
