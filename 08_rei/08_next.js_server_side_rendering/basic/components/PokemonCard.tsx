import React from "react";
type PokemonCardProps = {
  url: string;
  name: string;
};

export default async function PokemonCard({ url, name }: PokemonCardProps) {
  // ## Hier sind noch Daten aus der URL zum Fetchen, deswegen müssen wir
  // ## Nochaml fetchen
  const dataUrl = await fetch(url);
  const data = await dataUrl.json();

  //###
  const image = data.sprites.front_default;
  const power = data.stats[0].base_stat;
  /* 
  (sprites.front_default) und die Kraft (stats[0].base_stat).
  */
  return (
    <div className="bg-slate-800 text-white">
      {url}
      <div>
        <img src={image} alt={name} />
      </div>
      <h3>{name}</h3>
      <div>
        <p>{power}</p>
      </div>
    </div>
  );
}
