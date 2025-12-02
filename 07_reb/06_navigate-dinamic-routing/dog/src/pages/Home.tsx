import React, { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  // ## useParams ist ein Hook aus react-router-dom.
  // ## Er gibt dir alle Parameter aus der URL, die in der Route definiert wurden.

  // ## wenn path: "/dog/:breed" also /dog/husky dann gibt uns useParams() das folgendes Objekt
  // ##{ breed: "husky" }
  const [breed, setBreed] = useState<string>("");
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = breed.trim().toLowerCase();
    if (!trimmed) return;
    navigate(`/dog/${encodeURIComponent(trimmed)}`);
  };
  return (
    <main className="max-w-md mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Search Dog by Breed</h1>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          name="breed"
          id="breed"
          value={breed}
          onChange={(e) => setBreed(e.target.value)}
          aria-label="Breed"
          placeholder="Rasse eingeben (z. B. husky)"
          className="flex-1 rounded border px-3 py-2"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Suchen
        </button>
      </form>
    </main>
  );
};

export default Home;
