import { useState } from "react";
import { useFetch } from "../hooks/useFetch";
import SearchForm from "../components/SearchForm";
import ItemList from "../components/ItemList";
import ItemDetails from "../components/ItemDetails";
import LoadingSpinner from "../components/LoadingSpinner";

function Home() {
  const [search, setSearch] = useState("");
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const { data, loading, error } = useFetch(
    "https://pokeapi.co/api/v2/pokemon?limit=24"
  );

  const pokemons =
    data?.results.map((pokemon, index) => {
      const id = index + 1;

      return {
        id,
        name: pokemon.name,
        image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`,
      };
    }) || [];

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  async function handleSelectPokemon(pokemon) {
    try {
      setDetailsLoading(true);
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.id}`);
      const data = await response.json();

      setSelectedPokemon({
        id: data.id,
        name: data.name,
        image: data.sprites.front_default,
        height: data.height,
        weight: data.weight,
        types: data.types.map((item) => item.type.name),
      });
    } catch (error) {
      alert("Erro ao carregar detalhes do Pokémon.");
    } finally {
      setDetailsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-8">
      <section className="mx-auto max-w-6xl">
        <div className="mb-8 rounded-2xl bg-white p-6 text-center shadow-md">
          <h1 className="mb-2 text-3xl font-bold text-gray-800 sm:text-4xl">
            Catálogo Interativo de Pokémons
          </h1>

          <p className="text-gray-600">
            Busque, visualize e selecione Pokémons consumindo dados da PokeAPI.
          </p>
        </div>

        <SearchForm search={search} setSearch={setSearch} />

        {loading && <LoadingSpinner />}

        {error && (
          <p className="rounded-xl bg-red-100 p-4 text-center text-red-600">
            Erro: {error}
          </p>
        )}

        {!loading && !error && (
          <ItemList pokemons={filteredPokemons} onSelect={handleSelectPokemon} />
        )}

        {detailsLoading && (
          <p className="mt-6 text-center font-semibold text-blue-600">
            Carregando detalhes...
          </p>
        )}

        <ItemDetails
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      </section>
    </main>
  );
}

export default Home;
