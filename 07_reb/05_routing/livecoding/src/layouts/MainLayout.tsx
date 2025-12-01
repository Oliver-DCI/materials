import { Outlet } from "react-router-dom";

const MainLayout = () => {
  return (
    <>
      {/* Navigation immer sichtbar für die ganze App
      <NavBar />
      */}
      <main className="p-6">
        {/* Hier erscheinen alle Seiten */}
        <Outlet />
      </main>
      <footer className="bg-gray-900 text-white p-6">
        {/* Footer sichtbar für die ganze App*/}
        @test
      </footer>
    </>
  );
};

export default MainLayout;
