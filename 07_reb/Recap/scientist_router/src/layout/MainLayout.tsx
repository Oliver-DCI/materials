import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <div className="min-h-screen  bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm py-8 px-4 mb-8">
        <div className="max-w-4xl mx-auto text-center">
          <nav className="flex gap-4 p-4 items-center justify-center">nav</nav>
          <h1></h1>
        </div>
      </header>
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pb-12">
        <Outlet />
      </main>
      <footer className="py-6 border-t border-gray-200 text-center text-gray-400 text-sm">
        &copy; {new Date().getFullYear()} Worker App
      </footer>
    </div>
  );
};

export default MainLayout;
