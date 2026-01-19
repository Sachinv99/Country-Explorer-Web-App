export const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  countries,
  setCountries,
}) => {
  const sortCountries = (order) => {
    if (order === "asc") {
      setCountries([...countries].sort((a, b) => a.name.localeCompare(b.name)));
    } else {
      setCountries([...countries].sort((a, b) => b.name.localeCompare(a.name)));
    }
  };

  return (
    <section className="section-searchFilter container">
      <div>
        <input
          type="text"
          className="search-input"
          placeholder="Search..."
          value={search || ""}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <div>
        <button onClick={() => sortCountries("asc")}>ASC</button>
      </div>
      <div>
        <button onClick={() => sortCountries("desc")}>DESC</button>
      </div>
      <div>
        <select
          className="select-section"
          value={filter || ""}
          onChange={(event) => setFilter(event.target.value)}
        >
          <option value="all">Filter by Region</option>
          <option value="Africa">Africa</option>
          <option value="America">America</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </section>
  );
};
