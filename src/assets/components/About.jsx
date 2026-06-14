import React from "react";
import { SiParamountplus } from "react-icons/si";
import { MdOutlineFestival } from "react-icons/md";
import { GiThreeLeaves } from "react-icons/gi";
import { GiByzantinTemple } from "react-icons/gi";
import { FaHotel } from "react-icons/fa6";
import { TbTrekking } from "react-icons/tb";
const About = () => {
  return (
    <div className="about">

      <section className="about-hero">
        <h1>About Visit Nepal 2028</h1>
        <p>
          A journey beyond the mountains, into the heart of Nepal.
        </p>
      </section>

      <section className="about-content">
        <div className="about-text">
          <h2>Our Mission</h2>

          <p>
            Visit Nepal 2028 is dedicated to showcasing the incredible beauty,
            culture, heritage, and hidden treasures of Nepal to travelers from
            around the world. From the world's highest peaks to peaceful
            villages and ancient temples, Nepal offers experiences unlike
            anywhere else on Earth.
          </p>

          <p>
            Our mission is to encourage sustainable tourism, support local
            communities, and inspire visitors to discover both the famous and
            lesser-known destinations across the country.
          </p>
        </div>
      </section>

      <section className="highlights">
        <h2>Why Visit Nepal?</h2>

        <div className="cards">

          <div className="card">
            <h3><SiParamountplus /> Majestic Himalayas</h3>
            <p>
              Home to Mount Everest and eight of the world's highest peaks.
            </p>
          </div>

          <div className="card">
            <h3><MdOutlineFestival /> Rich Heritage</h3>
            <p>
              Explore ancient temples, monasteries, and UNESCO World Heritage
              Sites.
            </p>
          </div>

          <div className="card">
            <h3><GiThreeLeaves /> Natural Beauty</h3>
            <p>
              Discover lakes, forests, waterfalls, and breathtaking landscapes.
            </p>
          </div>

          <div className="card">
            <h3><GiByzantinTemple /> Diverse Culture</h3>
            <p>
              Experience vibrant festivals, traditions, and warm hospitality.
            </p>
          </div>

          <div className="card">
            <h3><FaHotel /> Hospitality </h3>
            <p>
              Experience warm hospitality and friendly nature.
            </p>
          </div>
          
          <div className="card">
            <h3><TbTrekking /> Adventure </h3>
            <p>
              Experience thrill, excitement and fun.
            </p>
          </div>

        </div>
      </section>

      <section className="vision">
        <h2>Our Vision</h2>

        <p>
          To make Nepal one of the world's most loved travel destinations by
          promoting responsible tourism and unforgettable travel experiences.
        </p>
      </section>

    </div>
  );
};

export default About;