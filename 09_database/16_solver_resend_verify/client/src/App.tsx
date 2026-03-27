import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import VerifyEmail from "./components/verifyEmail";
import Home from "./components/Home";
import Profile from "./components/Profile";

function App() {
  return (
    
    <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center ">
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
