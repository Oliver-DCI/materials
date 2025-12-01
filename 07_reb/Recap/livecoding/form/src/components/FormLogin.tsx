import { useState, type FormEvent } from "react";

type LoginData = {
  email: string;
  password: string;
};

// <LoginData> generische Typen

const FormLogin = () => {
  const [loginData, setLoginData] = useState<LoginData>({
    email: "",
    password: "",
  });

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    /* if (
      loginData.email === "test@test.de" &&
      loginData.password === "abcd123"
    ) {
      alert("du bist eingeloggt");
    } else {
      alert("prüfe deine Logindaten");
    } */

    loginData.email === "test@test.de" && loginData.password === "abcd123"
      ? alert("du bist eingeloggt")
      : alert("prüfe deine Logindaten");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white max-w-sm md: max-auto 
      rounded-lg shadow-xl p-6 space-y-3"
    >
      <h2 className="text-3xl text-center">Login</h2>
      <div className="space-y-2">
        <label className="text-lg font-semibold" htmlFor="email">
          Email:
        </label>
        <input
          type="email"
          name="email"
          id="email"
          className=" w-full border rounded py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="your email"
          value={loginData.email}
          onChange={(e) =>
            setLoginData((prev) => ({ ...prev, email: e.target.value }))
          }
        />
      </div>
      <div className="space-x-2">
        <label htmlFor="password" className="text-lg font-semibold">
          Password:
        </label>
        <input
          type="password"
          name="password"
          id="password"
          className="w-full border rounded py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="your password"
          value={loginData.password}
          onChange={(e) =>
            setLoginData((prev) => ({ ...prev, password: e.target.value }))
          }
        />
      </div>
      <button
        type="submit"
        className="w-full bg-blue-700 px-4 py-2 text-white 
      rounded font-semibold"
      >
        send
      </button>
    </form>
  );
};

export default FormLogin;
