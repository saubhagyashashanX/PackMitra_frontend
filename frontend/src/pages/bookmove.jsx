import Navbar from "../component/navbar";
import "./book.css";

function BookMove() {
  return (
    <>
      <Navbar />

      <div className="book-container">
        <h2>Book a Move</h2>

        <input placeholder="Your Name" />
        <input placeholder="Phone Number" />
        <input placeholder="Pickup City" />
        <input placeholder="Drop City" />

        <button>Submit Booking</button>
      </div>
    </>
  );
}

export default BookMove;
