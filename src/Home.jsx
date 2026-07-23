import "./Home.css";
import food from "./assets/food.jpg";
import leaf1 from "./assets/leaf1.jpg";
import leaf2 from "./assets/leaf2.jpg";
import Booktable from './Booktable.jsx'
const Hero = () =>{
  return (
    <section className="hero">

      <img src={leaf1} className="leaf leaf1" />
      <img src={leaf2} className="leaf leaf2" />
      <img src={leaf1} className="leaf leaf3" />

      <div className="hero-left">

        <span className="tag">
          WELCOME TO OUR RESTAURANT
        </span>

        <h1>
          Gourmet Cuisine From
          <br />
          Fresh Local Ingredients
        </h1>

        <p>
          Enjoy your favorite dishes in our restaurants!
        </p>

        <div className="hero-buttons">

          <button className="book-btn">
            Book a Table
          </button>

          <span className="phone">
            📞 +1 (234) 567 89 00
          </span>

        </div>

      </div>

      <div className="hero-right">
        <img src={food} alt="Food" />
      </div>

    </section>
  );
};

export default Hero;