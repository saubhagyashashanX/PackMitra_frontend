import { useState } from "react";
import "./FAQ.css";

function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How do I book a shipment?",
      answer: "Booking a shipment is easy! Simply go to the 'Book a Move' page, fill in your pickup and delivery details, select a partner, and confirm your booking. You'll receive a confirmation with tracking details."
    },
    {
      question: "What are the payment options available?",
      answer: "We accept all major payment methods for your convenience: Credit/Debit Cards (Visa, Mastercard, RuPay), UPI (Google Pay, PhonePe, Paytm, BHIM, and all UPI apps), Net Banking (all major banks), and Digital Wallets (Paytm, PhonePe, Amazon Pay, Freecharge, etc.). All payments are processed securely through Razorpay, a PCI-DSS compliant payment gateway."
    },
    {
      question: "How can I track my shipment?",
      answer: "You can track your shipment in real-time by visiting the 'Track' page and entering your booking ID. You'll receive updates at every stage of the delivery process."
    },
    {
      question: "What happens if my package is damaged?",
      answer: "We take utmost care in handling your packages. In the rare event of damage, please contact our support team immediately with photos and your booking ID. We'll investigate and provide appropriate compensation as per our terms."
    },
    {
      question: "Can I cancel my booking?",
      answer: "Yes, you can cancel your booking before the partner picks up your package. Cancellation charges may apply depending on the timing. Please check our cancellation policy for detailed information."
    },
    {
      question: "What is the delivery time?",
      answer: "Delivery time depends on the distance, speed option selected, and partner availability. Standard delivery typically takes 2-5 business days for inter-city shipments. Express options are available for faster delivery."
    },
    {
      question: "Do you provide insurance for shipments?",
      answer: "Yes, we offer optional insurance coverage for your shipments. You can add insurance during the booking process. The premium depends on the declared value of your package."
    },
    {
      question: "What items are prohibited for shipping?",
      answer: "We do not ship hazardous materials, illegal items, perishable goods without proper packaging, cash, jewelry, or items prohibited by law. Please refer to our terms and conditions for a complete list."
    },
    {
      question: "How do I become a partner?",
      answer: "You can become a partner by registering on our 'Become a Partner' page. Fill in your details, vehicle information, and business documents. Our team will review your application and get back to you within 2-3 business days."
    },
    {
      question: "What are the charges for shipping?",
      answer: "Shipping charges depend on factors like distance, weight, dimensions, speed option, and vehicle type. You'll see the exact price before confirming your booking. We offer competitive rates with transparent pricing."
    },
    {
      question: "Can I change the delivery address after booking?",
      answer: "Yes, you can request an address change by contacting our support team before the package is out for delivery. Additional charges may apply for address changes depending on the new location."
    },
    {
      question: "What if the recipient is not available?",
      answer: "If the recipient is not available, our delivery partner will attempt delivery up to 2 more times. After that, the package will be held at our local facility. You can reschedule delivery or arrange pickup by contacting support."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      <div className="faq-container">
        <h1 className="faq-title">Frequently Asked Questions</h1>
        <p className="faq-subtitle">Find answers to common questions about our logistics services</p>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
              <div className="faq-question" onClick={() => toggleFAQ(index)}>
                <span>{faq.question}</span>
                <span className="faq-icon">{openIndex === index ? '−' : '+'}</span>
              </div>
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-contact">
          <h3>Still have questions?</h3>
          <p>Can't find the answer you're looking for? Please get in touch with our friendly team.</p>
          <div className="faq-contact-info">
            <p>📧 support@packmitra.com</p>
            <p>📞 +91 7462928822</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FAQ;
