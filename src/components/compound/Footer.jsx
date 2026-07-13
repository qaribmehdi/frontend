function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-logo">
          <h2>Sylvan <span>Woods</span></h2>
          <p>
            Architectural timber specimens and luxury hardwood species sourced sustainably and prepared to perfection.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Navigation</h3>
          <a href="/">Home Showcase</a>
          <a href="/about">Our Heritage</a>
          <a href="/woods">Specimen Catalog</a>
          <a href="/contact">Inquire Now</a>
        </div>

        <div className="footer-contact">
          <h3>Sylvan Office</h3>
          <p>Email: concierge@sylvanwoods.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Himalayan Forestry & Timber Depot, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Sylvan Woods. All Rights Reserved. Crafted for Sustainable Luxury.
      </div>
    </footer>
  );
}

export default Footer;