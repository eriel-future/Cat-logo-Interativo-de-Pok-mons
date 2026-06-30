function SearchForm({ search, setSearch }) {
  return (
    <form className="mb-6" onSubmit={(event) => event.preventDefault()}>
      <label htmlFor="search" className="mb-2 block font-semibold text-gray-700">
        Buscar Pokémon
      </label>

      <input
        id="search"
        type="text"
        placeholder="Digite o nome do Pokémon..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      />
    </form>
  );
}

export default SearchForm;
