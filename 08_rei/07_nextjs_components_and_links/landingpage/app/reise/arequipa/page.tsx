import {
  HiOutlineClock,
  HiOutlineCurrencyEuro,
  HiOutlineSun,
} from "react-icons/hi";

const AREQUIPA_TOURS = [
  {
    id: 5,
    city: "Arequipa",
    title: "Colca Canyon Trekking",
    duration: "2 Tage",
    price: "120€",
    img: "https://images.unsplash.com/photo-1617382119463-101efd32d048?q=80&w=1171",
  },
  {
    id: 6,
    city: "Arequipa",
    title: "Sillar Route & Kloster",
    duration: "5 Std.",
    price: "35€",
    img: "https://plus.unsplash.com/premium_photo-1697730211435-ba61d99b895a?q=80&w=1170",
  },
];

export default function ArequipaPage() {
  return (
    <div className="container mx-auto px-6 py-12">
      {/* Intro Sektion */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h1 className="text-4xl font-bold mb-6 italic text-slate-800">
          Arequipa: Die <span className="text-red-600">weiße Schönheit</span>{" "}
          unter Vulkanen
        </h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          Willkommen in Arequipa, der Stadt, die aus hellem Vulkangestein
          (Sillar) erbaut wurde. Hier scheint fast 300 Tage im Jahr die Sonne!
          Ob du durch das farbenfrohe Santa-Catalina-Kloster schlendern oder den
          majestätischen Kondor im tiefen Colca Canyon beobachten möchtest – wir
          begleiten dich auf Deutsch und Englisch durch diese einzigartige
          Region.
        </p>
      </div>

      {/* Touren Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        {AREQUIPA_TOURS.map((tour) => (
          <div
            key={tour.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 group"
          >
            <div className="h-64 overflow-hidden">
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
                  <HiOutlineClock className="text-red-500" /> {tour.duration}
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
