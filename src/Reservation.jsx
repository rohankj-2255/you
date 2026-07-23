
import "./Reservation .css";

const Reservation = () => {
  return (
    <section className="reservation">
      <div className="reservation-container">

        {/* Left Side */}
        <div className="reservation-content">
          <p className="sub-title">RESERVE YOUR TABLE</p>
          <h1>Book Your Dining Experience</h1>
          <p>
            Reserve your favorite table and enjoy delicious cuisine made from
            fresh local ingredients. We look forward to serving you.
          </p>

          <div className="info-box">
            <div>
              <h3>📍 Address</h3>
              <p>123 Food Street,kakkanad , Eranakulam</p>
            </div>

            <div>
              <h3>📞 Phone</h3>
              <p>91+ 8865437821</p>
            </div>

            <div>
              <h3>🕒 Opening Hours</h3>
              <p>Mon - Sun : 10:00 AM - 11:00 PM</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="reservation-form">
          <h2>Reservation Form</h2>

          <form>
            <input type="text" placeholder="Full Name" />

            <input type="email" placeholder="Email Address" />

            <input type="tel" placeholder="Phone Number" />

            <div className="row">
              <input type="date" />
              <input type="time" />
            </div>

            <div className="row">
              <select>
                <option>Guests</option>
                <option>1 Person</option>
                <option>2 Persons</option>
                <option>3 Persons</option>
                <option>4 Persons</option>
                <option>5+ Persons</option>
              </select>

              <select>
                <option>Table Type</option>
                <option>Indoor</option>
                <option>Outdoor</option>
                <option>VIP</option>
              </select>
            </div>

            <textarea
              rows="5"
              placeholder="Special Request..."
            ></textarea>

            <button type="submit">Book Now</button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default Reservation;