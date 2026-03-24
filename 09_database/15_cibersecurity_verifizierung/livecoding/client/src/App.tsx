import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Login from "./components/Login";
import Register from "./components/Register";
import VerifyEmail from "./components/verifyEmail";
import Home from "./components/Home";
import Profile from "./components/Profile";

function App() {
  return (
    <div className="min-h-screen  bg-slate-50 p-4 md:p-10">
      <BrowserRouter>
        <Routes>
          {/* Die Startseite */}
          <Route path="/" element={<Home />} />
          <Route path="/profile" element={<Profile />} />

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          {/* Hier wird verlinkt */}
          <Route path="/verify" element={<VerifyEmail />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
