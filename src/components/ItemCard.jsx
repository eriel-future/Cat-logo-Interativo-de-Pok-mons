function ItemCard({ pokemon, onSelect }) {
  return (
    <article
      onClick={() => onSelect(pokemon)}
      className="cursor-pointer rounded-2xl bg-white p-5 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
    >
      <img
        src={pokemon.image}
        alt={pokemon.name}
        className="mx-auto h-28 w-28 object-contain"
      />

      <h2 className="mt-4 text-center text-xl font-bold capitalize text-gray-800">
        {pokemon.name}
      </h2>

      <p className="mt-1 text-center text-sm text-gray-500">
        Nº {pokemon.id}
      </p>

      <button className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
        Ver detalhes
      </button>
    </article>
  );
}

export default ItemCard;
