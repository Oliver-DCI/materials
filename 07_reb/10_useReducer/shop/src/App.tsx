import Header from "./components/Header";
import ShopCard from "./components/ShopCard";
import ShopCartItem from "./components/ShopCartItem";

const App = () => {
  return (
    <div className="min-h-dvh bg-gray-50 flex flex-col ">
      <Header />
      <main className="grow conatiner mx-auto px-4 grid grid-cols-1 lg:grid-cols-3">
        <section className="lg:col-span-2 ">
          <div>
            <h3>List of products</h3>
          </div>
          <ShopCard />
        </section>
        <aside className="lg:col-span-1">
          <div className="sticky">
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
