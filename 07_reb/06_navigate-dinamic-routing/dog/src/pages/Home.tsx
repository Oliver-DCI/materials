import React, { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [breed, setBreed] = useState<string>("");
  const navigate = useNavigate(); 

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = breed.trim().toLowerCase();
    if (!trimmed) return;
    navigate(`/dog/${encodeURIComponent(trimmed)}`)   
    
  };
  return (
    <main>
      <h2> Search - Dogs</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="breed"
          id="breed"
          value={breed}
          onChange={(e) => setBreed(e.target.value)}
          placeholder="zB. husky"
        />
        <button type="submit" className="bg-blue700 px-4 py-1.5 ">
          search
        </button>
      </form>
    </main>
  );
};

export default Home;
