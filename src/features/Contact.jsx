import { useState } from "react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="contact">
      <div className="contact-container">

        <div className="contact-info">
          <h2>Timber Inquiries</h2>

          <p>
            For custom grading orders, bulk architectural projects, or specific moisture specification timber, reach out to our forestry concierge office.
          </p>

          <div className="info-box">
            <h4>📍 Depot Location</h4>
            <p>Himalayan Forestry District, Dehradun, Uttarakhand, India</p>
          </div>

          <div className="info-box">
            <h4>📧 Concierge Email</h4>
            <p>concierge@sylvanwoods.com</p>
          </div>

          <div className="info-box">
            <h4>📞 Phone Line</h4>
            <p>+91 9876543210 (Mon-Sat, 9AM - 6PM)</p>
          </div>
        </div>

        {submitted ? (
          <div className="contact-form" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <h2 style={{ color: 'var(--accent-gold)' }}>✦ Inquiry Received ✦</h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '12px' }}>
              Thank you for contacting Sylvan Woods. Our specimen specialist will review your timber specifications and respond within 24 hours.
            </p>
            <button className="btn-gold" style={{ marginTop: '24px' }} onClick={() => setSubmitted(false)}>Send Another Message</button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Request Specifications</h2>

            <label>Full Name</label>
            <input type="text" placeholder="e.g. Architect Dev Sharma" required />

            <label>Business Email</label>
            <input type="email" placeholder="e.g. dev@architecturefirm.com" required />

            <label>Timber Interest</label>
            <input type="text" placeholder="e.g. Kerala Teak, Himalayan Cedar" required />

            <label>Project Details / Graded Quantity</label>
            <textarea
              rows="5"
              placeholder="Please describe your required sizes, density specifications, and quantities..."
              required
            ></textarea>

            <button type="submit">Submit Specimen Inquiry</button>
          </form>
        )}

      </div>
    </section>
  );
}