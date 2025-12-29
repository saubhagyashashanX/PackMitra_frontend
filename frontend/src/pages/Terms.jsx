import "./Terms.css";

function Terms() {
  return (
    <div className="terms-page">
      <div className="terms-container">
        <h1 className="terms-title">Terms and Conditions</h1>
        <p className="terms-last-updated">Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

        <div className="terms-content">
          <section className="terms-section">
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using PackMitra's services, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section className="terms-section">
            <h2>2. Service Description</h2>
            <p>
              PackMitra provides logistics and shipping services connecting customers with transportation partners. We facilitate the booking and tracking of shipments but are not directly responsible for the physical transportation of goods.
            </p>
          </section>

          <section className="terms-section">
            <h2>3. User Responsibilities</h2>
            <ul>
              <li>You must provide accurate and complete information when booking a shipment</li>
              <li>You are responsible for ensuring that items being shipped comply with applicable laws and regulations</li>
              <li>You must ensure that packages are properly packed and labeled</li>
              <li>You are responsible for the accuracy of pickup and delivery addresses</li>
              <li>You must be available at the specified pickup and delivery times</li>
            </ul>
          </section>

          <section className="terms-section">
            <h2>4. Prohibited Items</h2>
            <p>The following items are strictly prohibited from shipping:</p>
            <ul>
              <li>Hazardous materials (flammable, explosive, toxic, or radioactive substances)</li>
              <li>Illegal items or substances</li>
              <li>Perishable goods without proper packaging and labeling</li>
              <li>Cash, currency, or negotiable instruments</li>
              <li>Precious metals, jewelry, or valuable items without declared value</li>
              <li>Weapons, ammunition, or explosives</li>
              <li>Live animals or plants without proper documentation</li>
              <li>Items prohibited by local, state, or federal laws</li>
            </ul>
          </section>

          <section className="terms-section">
            <h2>5. Booking and Payment</h2>
            <ul>
              <li>All bookings are subject to partner availability</li>
              <li>Payment must be made in full at the time of booking confirmation</li>
              <li>Prices are subject to change without notice until booking is confirmed</li>
              <li>We accept various payment methods including credit/debit cards, UPI, net banking, and digital wallets</li>
              <li>All payments are processed securely through our payment gateway partners</li>
            </ul>
          </section>

          <section className="terms-section">
            <h2>6. Cancellation and Refund Policy</h2>
            <ul>
              <li>Cancellations made before partner pickup: Full refund minus processing fees (5%)</li>
              <li>Cancellations made after partner pickup but before dispatch: 50% refund</li>
              <li>Cancellations made after dispatch: No refund</li>
              <li>Refunds will be processed within 7-14 business days</li>
              <li>Refunds will be credited to the original payment method</li>
            </ul>
          </section>

          <section className="terms-section">
            <h2>7. Liability and Insurance</h2>
            <ul>
              <li>PackMitra's liability is limited to the declared value of the shipment or the actual cost of the service, whichever is lower</li>
              <li>We recommend purchasing insurance for valuable items</li>
              <li>We are not liable for delays caused by circumstances beyond our control (natural disasters, strikes, etc.)</li>
              <li>Damage claims must be reported within 48 hours of delivery</li>
              <li>Claims must include photographic evidence and original packaging</li>
            </ul>
          </section>

          <section className="terms-section">
            <h2>8. Delivery Terms</h2>
            <ul>
              <li>Delivery times are estimates and not guaranteed</li>
              <li>Delivery attempts will be made up to 2 times</li>
              <li>If delivery cannot be completed, packages will be held at our local facility</li>
              <li>Storage charges may apply for packages held beyond 7 days</li>
              <li>Recipient must provide valid identification for delivery</li>
            </ul>
          </section>

          <section className="terms-section">
            <h2>9. Partner Responsibilities</h2>
            <ul>
              <li>Partners are independent contractors and not employees of PackMitra</li>
              <li>Partners are responsible for maintaining valid licenses and insurance</li>
              <li>Partners must handle packages with care and follow safety regulations</li>
              <li>PackMitra reserves the right to remove partners who violate terms or provide poor service</li>
            </ul>
          </section>

          <section className="terms-section">
            <h2>10. Privacy Policy</h2>
            <p>
              Your use of our services is also governed by our Privacy Policy. Please review our Privacy Policy to understand our practices regarding the collection and use of your personal information.
            </p>
          </section>

          <section className="terms-section">
            <h2>11. Intellectual Property</h2>
            <p>
              All content, logos, trademarks, and intellectual property on this platform are the property of PackMitra or its licensors. You may not use, reproduce, or distribute any content without prior written permission.
            </p>
          </section>

          <section className="terms-section">
            <h2>12. Dispute Resolution</h2>
            <ul>
              <li>Any disputes will be resolved through good faith negotiation</li>
              <li>If negotiation fails, disputes will be subject to binding arbitration</li>
              <li>Arbitration will be conducted in accordance with applicable laws</li>
              <li>You waive your right to participate in class-action lawsuits</li>
            </ul>
          </section>

          <section className="terms-section">
            <h2>13. Modifications to Terms</h2>
            <p>
              PackMitra reserves the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of the service after changes are posted constitutes acceptance of the modified terms.
            </p>
          </section>

          <section className="terms-section">
            <h2>14. Termination</h2>
            <p>
              We reserve the right to terminate or suspend your account and access to our services at our sole discretion, without notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties.
            </p>
          </section>

          <section className="terms-section">
            <h2>15. Contact Information</h2>
            <p>
              For any questions regarding these Terms and Conditions, please contact us at:
            </p>
            <ul>
              <li>Email: legal@packmitra.com</li>
              <li>Phone: +91 7462928822</li>
              <li>Address: [Your Company Address]</li>
            </ul>
          </section>

          <section className="terms-section">
            <h2>16. Governing Law</h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in [Your City], India.
            </p>
          </section>
        </div>

        <div className="terms-acknowledgment">
          <p>
            By using PackMitra's services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Terms;
