import {
  HiOutlineMap,
  HiOutlineClock,
  HiOutlineCurrencyEuro,
} from "react-icons/hi";

// Wir definieren die Touren als Array von Objekten (Best Practice für den Unterricht)
const TOURS = [
  // CUSCO (4 Touren)
  {
    id: 1,
    city: "Cusco",
    title: "Machu Picchu Express",
    duration: "1 Tag",
    price: "299€",
    img: "https://images.unsplash.com/photo-1587595431973-160d0d94add1?q=80&w=500",
  },
  {
    id: 2,
    city: "Cusco",
    title: "Heiliges Tal der Inka",
    duration: "1 Tag",
    price: "85€",
    img: "https://plus.unsplash.com/premium_photo-1733306478881-ccd8bb5db263?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    city: "Cusco",
    title: "Rainbow Mountain Trek",
    duration: "1 Tag",
    price: "65€",
    img: "https://images.unsplash.com/photo-1674104115289-0e57dd4268b6?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    city: "Cusco",
    title: "City Tour & Sacsayhuamán",
    price: "45€",
    duration: "4 Std.",
    img: "https://images.unsplash.com/photo-1640549768697-6e9483127244?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  // AREQUIPA (2 Touren)
  {
    id: 5,
    city: "Arequipa",
    title: "Colca Canyon Trekking",
    duration: "2 Tage",
    price: "120€",
    img: "https://images.unsplash.com/photo-1617382119463-101efd32d048?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    city: "Arequipa",
    title: "Sillar Route & Kloster",
    duration: "5 Std.",
    price: "35€",
    img: "https://plus.unsplash.com/premium_photo-1697730211435-ba61d99b895a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },

  // PUNO (1 Tour)
  {
    id: 7,
    city: "Puno",
    title: "Uros & Taquile Inseln",
    duration: "1 Tag",
    price: "55€",
    img: "https://images.unsplash.com/photo-1544144554-41d909fadcf3?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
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

export default function ReisePage() {
  return (
    <div className="container mx-auto py-16 px-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Unsere Exklusiven Touren</h1>
        <p className="text-gray-600 max-w-2xl mx-auto italic text-lg">
          Von den Gipfeln der Anden bis zu den schwimmenden Inseln des
          Titicacasees. Wähle dein nächstes Abenteuer in Cusco, Arequipa oder
          Puno.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TOURS.map((tour) => (
          <div
            key={tour.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition group"
          >
            {/* Bild Bereich */}
            <div className="relative h-56 overflow-hidden">
              <img
                src={tour.img}
                alt={tour.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
              <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                {tour.city}
              </span>
            </div>

            {/* Content Bereich */}
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3 text-slate-800">
                {tour.title}
              </h3>

              <div className="flex items-center justify-between text-gray-500 text-sm mb-6">
                <div className="flex items-center gap-1">
                  <HiOutlineClock className="text-red-500" /> {tour.duration}
                </div>
                <div className="flex items-center gap-1 font-bold text-slate-900">
                  <HiOutlineCurrencyEuro className="text-green-600" />{" "}
                  {tour.price}
                </div>
              </div>

              <button className="w-full bg-slate-100 text-slate-800 font-bold py-3 rounded-xl hover:bg-slate-800 hover:text-white transition">
                Tour Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
