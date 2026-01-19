import { NavLink } from "react-router-dom";

export const CountryCard = ({ country }) => {
  const { flag, name, capital, population, region } = country;

  return (
    <li className="country-card card">
      <div className="container-card bg-white-box">
        <span className="country-flag">{flag}</span>
        <div className="countryInfo">
          <h2>{name}</h2>
          <p>Population: {population.toLocaleString()}</p>
          <p>Region: {region}</p>
          <p>Capital: {capital}</p>
          {/* <span className="country-flag">{flag}</span> */}

          <NavLink to={`/country/${encodeURIComponent(name)}`}>
            <button>Read More</button>
          </NavLink>
        </div>
      </div>
    </li>
  );
};
