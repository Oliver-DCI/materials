import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center bg-gray-200 rounded-xl p-6">
      <h1 className="text-4xl font-bold text-slate-800 mb-4">Willkommen</h1>
      <p className="text-slate-600 mb-8 max-w-md">
        Schön, dass du da bist. Bitte logge dich ein oder erstelle ein neues
        Konto, um fortzufahren.
      </p>

      <div className="flex  flex-col gap-4">
        <Link
          to="/login"
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="px-6 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors shadow-sm"
        >
          Registrieren
        </Link>
      </div>
    </div>
  );
};

export default Home;
