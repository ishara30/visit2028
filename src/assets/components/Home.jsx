import React from "react";
import { Link } from "react-router-dom";


const Home = () => {
  return (
    <div className="home">
      <div className="overlay">
        <div className="hero-content">
          <h1>Visit Nepal 2028</h1>
          <p>
            Discover the hidden gems, breathtaking mountains, ancient
            heritage, and unforgettable adventures that Nepal has to offer.
          </p>
           <Link to ="/explore">
          <button onClick={()=> navigate ("/explore")}>Explore Nepal</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;