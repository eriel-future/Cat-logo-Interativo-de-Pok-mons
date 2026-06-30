import ItemCard from "./ItemCard";

function ItemList({ pokemons, onSelect }) {
  if (pokemons.length === 0) {
    return (
      <p className="rounded-xl bg-white p-6 text-center text-gray-600 shadow">
        Nenhum Pokémon encontrado.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {pokemons.map((pokemon) => (
        <ItemCard key={pokemon.id} pokemon={pokemon} onSelect={onSelect} />
      ))}
    </div>
  );
}

export default ItemList;
