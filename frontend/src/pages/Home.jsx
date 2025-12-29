import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Home.css";

function Home() {
  const [counters, setCounters] = useState({ deliveries: 0, partners: 0, cities: 0 });

  useEffect(() => {
    const animateCounters = () => {
      const targets = { deliveries: 10000, partners: 500, cities: 50 };
      const duration = 2000;
      const steps = 60;
      const increment = duration / steps;

      let current = { deliveries: 0, partners: 0, cities: 0 };
      const timer = setInterval(() => {
        current.deliveries = Math.min(current.deliveries + targets.deliveries / steps, targets.deliveries);
        current.partners = Math.min(current.partners + targets.partners / steps, targets.partners);
        current.cities = Math.min(current.cities + targets.cities / steps, targets.cities);
        
        setCounters({
          deliveries: Math.floor(current.deliveries),
          partners: Math.floor(current.partners),
          cities: Math.floor(current.cities)
        });

        if (current.deliveries >= targets.deliveries) {
          clearInterval(timer);
        }
      }, increment);
    };

    animateCounters();
  }, []);

  return (
    <>
      <div className="hero">
        <h1>Move Anything, Anywhere</h1>
        <p>Fast, reliable & affordable logistics at your fingertips.</p>

        <div className="hero-buttons">
          <Link to="/book" className="btn-primary">
            Book a Move
          </Link>
          <Link to="/partner/register" className="btn-secondary">
            Become a Partner
          </Link>
        </div>
      </div>

      {/* Statistics Section */}
      <section className="stats-section">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon">📦</div>
            <div className="stat-number">{counters.deliveries.toLocaleString()}+</div>
            <div className="stat-label">Successful Deliveries</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🚚</div>
            <div className="stat-number">{counters.partners}+</div>
            <div className="stat-label">Trusted Partners</div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📍</div>
            <div className="stat-number">{counters.cities}+</div>
            <div className="stat-label">Cities Covered</div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features-container">
          <h2 className="section-title">Why Choose PackMitra?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Fast Delivery</h3>
              <p>Get your shipments delivered quickly with our efficient logistics network</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>Affordable Rates</h3>
              <p>Competitive pricing without compromising on quality and reliability</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🔒</div>
              <h3>Secure Handling</h3>
              <p>Your packages are handled with care and tracked throughout the journey</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Real-time Tracking</h3>
              <p>Track your shipment in real-time from pickup to delivery</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌐</div>
              <h3>Wide Coverage</h3>
              <p>We serve multiple cities with an extensive partner network</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Trusted Service</h3>
              <p>Rated highly by thousands of satisfied customers</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works-section">
        <div className="how-it-works-container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps-container">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Book Your Move</h3>
              <p>Fill in your pickup and delivery details, select a partner, and confirm your booking</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Partner Assigned</h3>
              <p>We match you with the best partner based on your requirements and location</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Track & Monitor</h3>
              <p>Track your shipment in real-time and get updates at every step</p>
            </div>
            <div className="step-card">
              <div className="step-number">4</div>
              <h3>Safe Delivery</h3>
              <p>Your package is delivered safely to the destination</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2>Ready to Ship?</h2>
          <p>Join thousands of satisfied customers and experience seamless logistics</p>
          <Link to="/book" className="cta-button">
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-section">
            <h3 className="footer-logo">
              <span className="logo-primary">Pack</span>
              <span className="logo-accent">Mitra</span>
            </h3>
            <p>Your trusted logistics partner for fast, reliable, and affordable shipping solutions.</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/book">Book a Move</Link></li>
              <li><Link to="/track">Track Shipment</Link></li>
              <li><Link to="/partner/register">Become a Partner</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><Link to="/faq">FAQ</Link></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><Link to="/terms">Terms & Conditions</Link></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <ul>
              <li>📧 support@packmitra.com</li>
              <li>📞 +91 7462928822</li>
              <li>📍 Available in 50+ Cities</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 PackMitra. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Home;
