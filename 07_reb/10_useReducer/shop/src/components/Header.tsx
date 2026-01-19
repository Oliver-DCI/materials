import { useShop } from "../storage/ShopContext";

export const Header = () => {
  // Hier verrwenden wir unsere state aus dem ShopContext
  
  const { state } = useShop();
  return (
    <header
      className="bg-slate-700 text-white flex flex-row items-center justify-between sticky top-0 z-100
        px-6 py-4
        "
    >
      <h1 className="text-xl font-bold tracking-tight hover:text-blue-400 cursor-pointer">
        My-Shop
      </h1>
      <nav className="flex items-center gap-4">
        <div className="relative cursor-pointer group">
          <span className="flex items-center gap-2 group-hover:text-blue-300 transition">
            🛒 Warenkorb
            <span className="bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {state.items.length}
            </span>
          </span>
        </div>
        <button className="text-sm bg-slate-700 px-3 py-1 rounded-md hover:bg-slate-600">
          🌙 Dark Mode
        </button>
      </nav>
    </header>
  );
};
export default Header;
