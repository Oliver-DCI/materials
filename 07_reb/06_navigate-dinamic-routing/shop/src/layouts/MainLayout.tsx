import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <>
      {/* Navigation immer sichtbar für die ganze App */}
      <Navbar />

      <main className="">
        {/* Hier erscheinen alle Seiten */}
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;
