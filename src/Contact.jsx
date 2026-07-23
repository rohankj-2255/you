import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section className="contact">
      <div className="contact-container">

        {/* Left Section */}
        <div className="contact-info">
          <p className="contact-subtitle">GET IN TOUCH</p>

          <h1>We'd Love To Hear From You</h1>

          <p className="contact-text">
            Have questions about our menu or reservations? Send us a message and
            our team will get back to you as soon as possible.
          </p>

          <div className="contact-card">
            <h3>📍 Address</h3>
            <p>123 Food Street, New York, USA</p>
          </div>

          <div className="contact-card">
            <h3>📞 Phone</h3>
            <p>+1 (234) 567 89 00</p>
          </div>

          <div className="contact-card">
            <h3>📧 Email</h3>
            <p>foodiegor@gmail.com</p>
          </div>

          <div className="contact-card">
            <h3>🕒 Opening Hours</h3>
            <p>Mon - Sun : 10:00 AM - 11:00 PM</p>
          </div>
        </div>

        {/* Right Section */}
        <div className="contact-form">
          <h2>Send Message</h2>

          <form>
            <input type="text" placeholder="Your Name" />

            <input type="email" placeholder="Email Address" />

            <input type="text" placeholder="Subject" />

            <textarea
              rows="6"
              placeholder="Write your message..."
            ></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Contact;