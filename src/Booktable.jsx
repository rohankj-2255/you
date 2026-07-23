import "./BookTable.css";

function BookTable() {
  return (
    <div className="book-container">

      {/* Hero */}
      <section className="book-hero">
        <h1>Book Your Table</h1>
        <p>Reserve your seat and enjoy delicious food with your family.</p>
      </section>

      {/* Booking Section */}
      <section className="booking-section">

        <div className="booking-form">

          <h2>Reservation Form</h2>

          <form>

            <div className="input-group">
              <input type="text" placeholder="Full Name" required />
            </div>

            <div className="input-group">
              <input type="email" placeholder="Email Address" required />
            </div>

            <div className="input-group">
              <input type="tel" placeholder="Phone Number" required />
            </div>

            <div className="row">
              <input type="date" required />
              <input type="time" required />
            </div>

            <div className="input-group">
              <select>
                <option>1 Person</option>
                <option>2 Persons</option>
                <option>3 Persons</option>
                <option>4 Persons</option>
                <option>5 Persons</option>
                <option>6+ Persons</option>
              </select>
            </div>

            <div className="input-group">
              <textarea
                rows="5"
                placeholder="Special Request"
              ></textarea>
            </div>

            <button className="book-btn">
              Book Now
            </button>

          </form>

        </div>

        <div className="booking-info">

          <div className="info-card">
            <h3>Opening Hours</h3>

            <p>Monday - Friday</p>
            <span>09:00 AM - 10:00 PM</span>

            <p>Saturday</p>
            <span>10:00 AM - 11:00 PM</span>

            <p>Sunday</p>
            <span>10:00 AM - 09:00 PM</span>
          </div>

          <div className="info-card">
            <h3>Contact</h3>

            <p>📍 Foodie Gor Restaurant</p>
            <p>123 Main Street</p>
            <p>📞 +91 98765 43210</p>
            <p>✉ info@foodiegor.com</p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default BookTable;