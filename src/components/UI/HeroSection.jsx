import { FaLongArrowAltRight } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export const HeroSection = () => {
  return (
    <main className="hero-section main">
      <div className="container grid grid-two-cols">
        <div className="hero-content">
          <h1 className="heading-xl">Explore the Country, one at a Time.</h1>
          <p className="paragraph">
            Discover the unique culture, history, and landscapes of each country
            with our interactive explorer.
          </p>
          <NavLink to="/country">
            <button className="btn btn-darken btn-inline bg-white-box">
              Start Exploring <FaLongArrowAltRight />
            </button>
          </NavLink>
        </div>
        <div className="hero-image">
          <img
            src="/images/world.png"
            alt="World is Here"
            className="banner-image"
          />
        </div>
      </div>
    </main>
  );
};
