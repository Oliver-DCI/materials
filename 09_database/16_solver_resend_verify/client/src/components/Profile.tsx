import { Link } from "react-router-dom";

const Profile = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center bg-gray-200 rounded-xl">
      <div className="p-10 ">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Willkommen</h1>
        <p className="text-slate-600 mb-8 max-w-md ">
          Schön, dass du da bist. Bitte logge dich ein oder erstelle ein neues
          Konto, um fortzufahren.
        </p>
        <div>
          <Link className="text-blue-500" to="/">
            Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Profile;
