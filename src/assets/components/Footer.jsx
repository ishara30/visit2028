import React from "react"
import { FaInstagram } from "react-icons/fa"
import { FaFacebookSquare } from "react-icons/fa"
import { FaWhatsappSquare } from "react-icons/fa"
import { FaTwitter } from "react-icons/fa"

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>Visit Nepal 2028</h2>
          <p>
            Discover hidden valleys, majestic mountains, rich culture,
            ancient heritage, and unforgettable adventures across Nepal.
          </p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>About</li>
            <li>Gallery</li>
            <li>Contact</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Top Destinations</h3>
          <ul>
            <li>Pokhara</li>
            <li>Mustang</li>
            <li>Rara Lake</li>
            <li>Everest Region</li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="socials">
            <FaInstagram />
            <FaFacebookSquare />
            <FaWhatsappSquare />
            <FaTwitter />
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © 2028 Visit Nepal Campaign | Naturally Nepal
      </div>
    </footer>
  );
};

export default Footer;