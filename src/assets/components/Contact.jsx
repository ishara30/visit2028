import React from "react";


const Contact = () => {
  return (
    <div className="contact">

      <section className="contact-hero">
        <h1>Contact Us</h1>
        <p>
          We'd love to hear from you. Get in touch with the Visit Nepal 2028 team.
        </p>
      </section>

      <section className="contact-container">

        <div className="contact-info">
          <h2>Get In Touch</h2>

          <p>
            Whether you're planning your next adventure, seeking travel
            information, or interested in partnering with us, we're here to help.
          </p>

          <div className="info-box">
            <h3>📍 Address</h3>
            <p>Kathmandu, Nepal</p>
          </div>

          <div className="info-box">
            <h3>📞 Phone</h3>
            <p>+977 1 2345678</p>
          </div>

          <div className="info-box">
            <h3>📧 Email</h3>
            <p>info@visitnepal2028.com</p>
          </div>

          <div className="info-box">
            <h3>🕒 Office Hours</h3>
            <p>Sunday - Friday: 9:00 AM - 5:00 PM</p>
          </div>
        </div>

        <div className="contact-form">
          <h2>Send a Message</h2>

          <form>
            <input type="text" placeholder="Your Name" required />

            <input type="email" placeholder="Your Email" required />

            <input type="text" placeholder="Subject" required />

            <textarea
              rows="6"
              placeholder="Your Message"
              required
            ></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

      </section>

    </div>
  );
};

export default Contact;