import Header from "./components/Header";
import ShopCard from "./components/ShopCard";
import ShopCartItem from "./components/ShopCartItem";

const App = () => {
  return (
    <div className="min-h-dvh bg-gray-50 flex flex-col font-sans">
      <Header />
      <main className="grow container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8 ">
        <section className="lg:col-span-2 ">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-bold">Unsere Produkte</h3>
          </div>
          <ShopCard />
        </section>
        <aside className="lg:col-span-1">
          <div className="sticky top-30 ">
            <ShopCartItem />
          </div>
        </aside>
      </main>
      {/* <footer className="text-center text-2xl font-bold bg-slate-800 p-4 text-white">
        @mein shop 2016
      </footer> */}
    </div>
  );
};

export default App;
