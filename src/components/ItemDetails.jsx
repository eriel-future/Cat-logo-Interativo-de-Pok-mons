function ItemDetails({ pokemon, onClose }) {
  if (!pokemon) return null;

  return (
    <section className="mt-8 rounded-2xl bg-blue-50 p-6 shadow-md">
      <div className="flex justify-end">
        <button
          onClick={onClose}
          className="rounded-lg bg-red-500 px-4 py-2 font-semibold text-white transition hover:bg-red-600"
        >
          Fechar
        </button>
      </div>

      <div className="flex flex-col items-center text-center">
        <img
          src={pokemon.image}
          alt={pokemon.name}
          className="h-36 w-36 object-contain"
        />

        <h2 className="text-3xl font-bold capitalize text-gray-800">
          {pokemon.name}
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <p className="rounded-lg bg-white px-5 py-3 text-gray-700 shadow-sm">
            Altura: {pokemon.height}
          </p>

          <p className="rounded-lg bg-white px-5 py-3 text-gray-700 shadow-sm">
            Peso: {pokemon.weight}
          </p>
        </div>

        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {pokemon.types.map((type) => (
            <span
              key={type}
              className="rounded-full bg-blue-600 px-4 py-1 text-sm font-semibold capitalize text-white"
            >
              {type}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ItemDetails;
