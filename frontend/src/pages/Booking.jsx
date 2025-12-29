import { useState, useEffect } from "react";
import axios from "axios";
import "./book.css";

function Booking() {
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [pickupCity, setPickupCity] = useState("");
  const [dropCity, setDropCity] = useState("");
  const [loading, setLoading] = useState(false);
  const [partners, setPartners] = useState([]);
  const [selectedPartnerId, setSelectedPartnerId] = useState("");
  const [distanceKm, setDistanceKm] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [speed, setSpeed] = useState("standard");
  const [vehicleType, setVehicleType] = useState("small-van");
  const [findingOptions, setFindingOptions] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [currentBookingId, setCurrentBookingId] = useState(null);

  // Load Razorpay script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const findPartners = async () => {
    if (
      !customerName ||
      !customerPhone ||
      !pickupCity ||
      !dropCity ||
      !distanceKm ||
      !weightKg
    ) {
      alert("Please fill all fields, including distance and weight");
      return;
    }

    try {
      setFindingOptions(true);

      const res = await axios.post(
        "http://127.0.0.1:5000/api/bookings/options",
        {
          pickupCity,
          dropCity,
          distanceKm,
          weightKg,
          speed,
          vehicleType,
        }
      );

      const options = res.data.options || [];
      setPartners(options);

      if (options.length === 0) {
        alert("No partners available for this job. Please try different details.");
        setSelectedPartnerId("");
      } else if (options.length === 1) {
        // Auto-select if there's only one option
        setSelectedPartnerId(options[0]._id);
      } else {
        setSelectedPartnerId("");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to fetch partner options");
    } finally {
      setFindingOptions(false);
    }
  };

  const handlePayment = async (bookingId, amount) => {
    try {
      // Create payment order
      const orderRes = await axios.post("http://127.0.0.1:5000/api/payments/order", {
        bookingId,
        amount,
      });

      const { orderId, keyId } = orderRes.data;

      // Initialize Razorpay checkout with all payment methods
      const options = {
        key: keyId,
        amount: amount * 100, // Amount in paise
        currency: "INR",
        name: "PackMitra",
        description: `Payment for booking ${bookingId}`,
        order_id: orderId,
        handler: async function (response) {
          try {
            // Verify payment
            const verifyRes = await axios.post("http://127.0.0.1:5000/api/payments/verify", {
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
              bookingId: bookingId,
            });

            alert("Payment successful! Booking confirmed.");
            
            // Reset form
            resetForm();
          } catch (err) {
            console.error(err);
            alert("Payment verification failed. Please contact support.");
          }
        },
        prefill: {
          name: customerName,
          contact: customerPhone,
          email: "", // Can be added if email field is available
        },
        theme: {
          color: "#007bff", // Updated to match new blue theme
        },
        // Enable all payment methods
        method: {
          // Enable Cards (Credit/Debit)
          card: true,
          // Enable UPI
          upi: true,
          // Enable Net Banking
          netbanking: true,
          // Enable Digital Wallets (Paytm, PhonePe, etc.)
          wallet: true,
          // Enable other methods
          emi: false, // Set to true if you want EMI options
        },
        // Configure payment method display order
        notes: {
          bookingId: bookingId,
          customerName: customerName,
          customerPhone: customerPhone,
        },
        modal: {
          ondismiss: function () {
            alert("Payment cancelled. Booking is pending payment.");
          },
        },
        // Enable retry on payment failure
        retry: {
          enabled: true,
          max_count: 3,
        },
        // Enable international payments if needed
        international: false,
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      console.error(err);
      alert("Failed to initiate payment. Please try again.");
    }
  };

  const submitBooking = async () => {
    if (
      !customerName ||
      !customerPhone ||
      !pickupCity ||
      !dropCity ||
      !distanceKm ||
      !weightKg
    ) {
      alert("Please fill all fields, including distance and weight");
      return;
    }

    if (!selectedPartnerId) {
      alert("Please choose a partner for this move");
      return;
    }

    if (!selectedPrice) {
      alert("Please select a partner to see the price");
      return;
    }

    try {
      setLoading(true);

      // Create booking first
      const bookingRes = await axios.post("http://127.0.0.1:5000/api/bookings", {
        customerName,
        customerPhone,
        pickupCity,
        dropCity,
        partnerId: selectedPartnerId,
        distanceKm,
        weightKg,
        speed,
        vehicleType,
      });

      const bookingId = bookingRes.data._id;
      setCurrentBookingId(bookingId);

      // Initiate payment
      await handlePayment(bookingId, selectedPrice);
    } catch (err) {
      console.error(err);
      alert("Booking failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setCustomerName("");
    setCustomerPhone("");
    setPickupCity("");
    setDropCity("");
    setDistanceKm("");
    setWeightKg("");
    setSpeed("standard");
    setVehicleType("small-van");
    setSelectedPartnerId("");
    setPartners([]);
    setSelectedPrice(null);
    setCurrentBookingId(null);
  };

  const handlePrimaryAction = async () => {
    if (!partners.length) {
      await findPartners();
    } else {
      await submitBooking();
    }
  };

  return (
    <div className="booking-page">
      <div className="booking-wrapper">
        <div className="booking-column">
          <h2 className="booking-title">Book a Move</h2>

          <div className="booking-card">
            <input
              type="text"
              placeholder="Your Name"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Phone Number"
              value={customerPhone}
              onChange={(e) => setCustomerPhone(e.target.value)}
            />

            <div className="booking-row">
              <input
                type="text"
                placeholder="Pickup City"
                value={pickupCity}
                onChange={(e) => setPickupCity(e.target.value)}
              />
              <input
                type="text"
                placeholder="Drop City"
                value={dropCity}
                onChange={(e) => setDropCity(e.target.value)}
              />
            </div>

            <div className="booking-row">
              <input
                type="number"
                min="1"
                placeholder="Distance (km)"
                value={distanceKm}
                onChange={(e) => setDistanceKm(e.target.value)}
              />
              <input
                type="number"
                min="1"
                placeholder="Weight (kg)"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
              />
            </div>

            <div className="booking-row">
              <select
                value={speed}
                onChange={(e) => setSpeed(e.target.value)}
                className="booking-select"
              >
                <option value="standard">Standard delivery</option>
                <option value="express">Express delivery</option>
              </select>
              <select
                value={vehicleType}
                onChange={(e) => setVehicleType(e.target.value)}
                className="booking-select"
              >
                <option value="small-van">Small Van</option>
                <option value="large-van">Large Van</option>
                <option value="truck">Truck</option>
              </select>
            </div>

            <button
              className="booking-btn"
              onClick={handlePrimaryAction}
              disabled={loading || findingOptions}
            >
              {partners.length === 0
                ? findingOptions
                  ? "Finding partners..."
                  : "Find Partners"
                : loading
                ? "Booking..."
                : "Confirm Booking"}
            </button>

            {/* Payment Methods Info */}
            {partners.length > 0 && selectedPartnerId && (
              <div className="payment-methods-info">
                <p className="payment-methods-title">💳 Accepted Payment Methods:</p>
                <div className="payment-methods-list">
                  <span className="payment-method-badge">💳 Cards</span>
                  <span className="payment-method-badge">📱 UPI</span>
                  <span className="payment-method-badge">🏦 Net Banking</span>
                  <span className="payment-method-badge">💼 Wallets</span>
                </div>
                <p className="payment-methods-note">
                  Secure payment powered by Razorpay. All major payment methods accepted.
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="partner-column">
          <h3 className="partner-title">Choose your moving partner</h3>
          {partners.length === 0 ? (
            <p className="partner-empty">
              Fill the trip details and click &quot;Find Partners&quot; to see
              who’s available.
            </p>
          ) : (
            <div className="partner-grid">
              {partners.map((p) => (
                <button
                  key={p._id}
                  type="button"
                  className={`partner-card ${
                    selectedPartnerId === p._id ? "active" : ""
                  }`}
                  onClick={() => {
                    setSelectedPartnerId(p._id);
                    setSelectedPrice(p.price);
                  }}
                >
                  <div className="partner-name">{p.companyName}</div>
                  <div className="partner-meta">
                    <span className="partner-price">
                      ₹{p.price} total
                    </span>
                    <span className="partner-rating">
                      ⭐ {p.rating ? p.rating.toFixed(1) : "New"}
                      {p.totalRatings > 0 && ` (${p.totalRatings})`}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Booking;


