import { useEffect, useState, useCallback, useMemo } from "react";
import { getCountryData } from "../api/postApi";
import { Loader } from "../components/UI/Loader";
import { CountryCard } from "../components/Layout/CountryCard";
import { SearchFilter } from "../components/UI/SearchFilter";

export const Country = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [countries, setCountries] = useState([]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const res = await getCountryData();
        setCountries(res);
      } catch (error) {
        console.error("Error fetching country data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Remembers a function so it's not recreated on every render.
  // ✅ Function is only recreated when 'search' changes
  const searchCountry = useCallback(
    (country) => {
      if (search) {
        return country.name.toLowerCase().includes(search.toLowerCase());
      }
      return true;
    },
    [search]
  ); // Only recreate if 'search' changes

  // ✅ Only recreated when 'filter' changes
  const filterRegion = useCallback(
    (country) => {
      if (filter === "all") {
        return true;
      }
      return country.region.toLowerCase() === filter.toLowerCase();
    },
    [filter]
  );

  // ✅ Only recalculated when dependencies change
  const filterCountries = useMemo(
    () =>
      countries.filter(
        (country) => searchCountry(country) && filterRegion(country)
      ),
    [countries, searchCountry, filterRegion]
  );

  if (isLoading) return <Loader />;

  return (
    <section className="country-section">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        countries={countries}
        setCountries={setCountries}
      />

      <ul className="grid grid-four-cols">
        {filterCountries.map((curCountry) => {
          return <CountryCard country={curCountry} key={curCountry.name} />;
        })}
      </ul>
    </section>
  );
};
