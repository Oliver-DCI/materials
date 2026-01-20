import { NavLink, Outlet } from "react-router-dom";
import { useNextToBuyBook } from "../context/NextToBuyContext";
import { useNextToReadBook } from "../context/NextToReadContext";

const MainLayout = () => {
  const { buyList } = useNextToBuyBook();
  const { readList } = useNextToReadBook();
  return (
    <div className="min-h-screen  bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm py-8 px-4 mb-8">
        <div className="max-w-4xl mx-auto text-center">
          <nav className="flex gap-4 p-4 items-center justify-center">
            <NavLink to="/" className={`text-gray-500 text-x font-semibold`}>
              List
            </NavLink>
            <NavLink
              to="/read-books"
              className={`text-gray-500 text-x font-semibold`}
            >
              Next to Read{readList.length}
            </NavLink>
            <NavLink
              to="/buy-books"
              className={`text-gray-500 text-x font-semibold`}
            >
              {/*  Die Länge des Array anzeigen */}
              Next to Buy {buyList.length}
            </NavLink>
          </nav>
          <h1 className="text-2xl font-semibold text-gray-800">
            Genies der Welt
          </h1>
          <p className="text-l font-medium mt-4">
            Wissenschafler der Mathematik und Chemie
          </p>
        </div>
      </header>
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pb-12">
        <Outlet />
      </main>
      <footer className="py-6 border-t border-gray-200 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Super-Team App
      </footer>
    </div>
  );
};

export default MainLayout;
