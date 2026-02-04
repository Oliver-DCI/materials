import PokemonCard from "@/components/PokemonCard";
import PostCard from "@/components/PostCard";
import { getMonsters } from "@/lib/api/pokemons";
import { Monster } from "@/lib/types/pokemon";

export default async function PostPage() {
  // ## hier rufen wir unsere °Dten aus dem Ordenr /lib/api/Post
  const pokemons: Monster[] = await getMonsters();
  //console.log(pokemons);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <header className="mb-12">
        <h1 className="text-4xl font-bold text-slate-200 mb-2">
          Community Pokemon
        </h1>
        <p className="text-slate-400">
          Direkt vom Server gerendert via Pokemaon-Api-free
        </p>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pokemons.map((poki) => (
          <PokemonCard key={poki.name} url={poki.url} name={poki.name} />
        ))}
      </div>
    </div>
  );
}
