import { useEffect, useState } from "react";
import { NavLink, useParams } from "react-router-dom";
import { getCountryData } from "../../api/postApi";

export const CountryDetails = () => {
  const param = useParams(); // { id: "Afghanistan" }
  const countryId = param.id;

  const [country, setCountry] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCountry = async () => {
      try {
        setIsLoading(true);
        const countries = await getCountryData();
        const selectedCountry = countries.find(
          (c) =>
            c.name.toLowerCase() === decodeURIComponent(countryId).toLowerCase()
        );
        setCountry(selectedCountry);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchCountry();
  }, [countryId]);

  if (isLoading) return <p>Loading country details...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!country) return <p>Country not found</p>;

  return (
    <section className="card country-details-card container">
      <div className="container-card bg-white-box">
        <div className="country-image grid grid-two-cols">
          {/* FLAG */}
          <div className="country-flag">{country.flag}</div>

          <div className="country-content">
            <p className="card-title">{country.name}</p>

            <div className="infoContainer">
              <p>
                <span className="card-description">Population:</span>{" "}
                {country.population.toLocaleString()}
              </p>
              <p>
                <span className="card-description">Region:</span>{" "}
                {country.region}
              </p>
              <p>
                <span className="card-description">Sub Region:</span>{" "}
                {country.subregion}
              </p>
              <p>
                <span className="card-description">Capital:</span>{" "}
                {country.capital}
              </p>
              <p>
                <span className="card-description">Currency:</span>{" "}
                {country.currency}
              </p>
              <p>
                <span className="card-description">Languages:</span>{" "}
                {country.languages.join(", ")}
              </p>
              <p>
                <span className="card-description">Calling Code:</span>{" "}
                {country.callingCode}
              </p>
            </div>
          </div>
        </div>

        <div className="country-card-backBtn">
          <NavLink to="/country">
            <button>Go Back</button>
          </NavLink>
        </div>
      </div>
    </section>
  );
};
