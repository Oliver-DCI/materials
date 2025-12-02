import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

//const getUrl = (b: string) => `https://dog.ceo/api/breed/${b}/images/random`;
type ImageResp = { message: string; status: string };

const Dog = () => {
  const { breed } = useParams<{ breed?: string }>();

  const [breedImg, setBreedImg] = useState<string | null>(null); // Damit wir die Bilder speichern können
  const [error, setError] = useState<string | null>(null); // für die Fehler

  //################
  const getUrl = (b: string) => `https://dog.ceo/api/breed/${b}/images/random`;

  useEffect(() => {
    // ## 1. Wenn kein breed-Parameter vorhanden ist, Zustände setzen und beenden
    if (!breed) {
      setBreedImg(null);
      setError("Keine Rassen eingegeben");
      return;
    }

    // ## 2. Reset vorheriger Zustände vor dem Start des neuen Fetches
    setBreedImg(null);
    setError(null);
    const fetchDog = async () => {
      try {
        const url = getUrl(breed.toLowerCase());
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error("Daten konnte nicht geladen werden");
        }
        const data = (await response.json()) as ImageResp;

        setBreedImg(data.message);
      } catch (error) {
        alert("fehler  beim Laden");
      }
    };
    fetchDog();
  }, []);

  // 1. Kein breed-Parameter
  if (!breed) {
    return (
      <p className="text-red-600 text-center text-2xl">
        Keine Rasse angegeben.
      </p>
    );
  }

  // 2. Fehlerfall (API-Fehler oder Rasse nicht gefunden)
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600 text-xl font-medium p-4 border border-red-300 rounded-lg bg-red-50">
          Fehler: {error}
        </p>
      </div>
    );
  }

  // !!!
  //###### Sehr wichtig #############
  // 3. Initialer Zustand während des Ladens (kein Error, aber auch kein Bild)
  if (!breedImg) {
    return (
      <p className="text-center text-xl text-gray-700 mt-20">
        Lade Bild für <span className="capitalize">{breed}</span> …
      </p>
    );
  }
  return (
    <div>
      <img src={breedImg} alt={`Ein  ${breed}`} />
    </div>
  );
};

export default Dog;
