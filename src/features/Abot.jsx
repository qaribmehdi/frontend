export default function AboutDetail() {
  return (
    <section className="about">
      <div className="about-container">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800"
            alt="Timber Grading and Selection Process"
          />
        </div>

        <div className="about-content">
          <span className="about-tag">Our Legacy</span>

          <h1>Honoring Forest Craftsmanship</h1>

          <p>
            For decades, Sylvan Woods has stood as a hallmark of premium forestry and timber processing. We believe wood is not just a building resource, but a living record of nature's beauty. Our team inspects every single specimen at origin to ensure perfect cell structure, rich colors, and structural durability.
          </p>

          <p>
            With our modern solar kiln seasoning kilns and expert custom sizing department, we prepare local timber to withstand dry climates and high humilities, delivering logs that stay straight, stable, and strong.
          </p>

          <div className="about-stats">
            <div className="stat">
              <h2>35+</h2>
              <p>Wood Varieties</p>
            </div>

            <div className="stat">
              <h2>1.2k+</h2>
              <p>Clients Nationwide</p>
            </div>

            <div className="stat">
              <h2>25+</h2>
              <p>Years Seasoning</p>
            </div>
          </div>

          <button onClick={() => window.location.href = '/woods'}>Browse Specimen Catalog</button>
        </div>
      </div>
    </section>
  );
}