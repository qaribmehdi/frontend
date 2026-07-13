function Card({ item }) {
  // item is structured with { id, title, category, description, price, image, color, density, origin, available }
  return (
    <div className="card">
      <div className="card-image-wrap">
        <img src={item.image} alt={item.title} className="card-image" />
        <span className="card-badge">{item.category}</span>
      </div>

      <div className="card-content">
        <div className="card-heading">
          <h2>{item.title}</h2>
          <span className="card-rating">★★★★★</span>
        </div>

        <p>{item.description || "Premium graded timber specimen selected for architectural integrity and natural aesthetics."}</p>

        <div className="spec-grid">
          <div className="spec-item">
            Origin: <span>{item.origin || "India"}</span>
          </div>
          <div className="spec-item">
            Density: <span>{item.density ? `${item.density} kg/m³` : "660 kg/m³"}</span>
          </div>
          <div className="spec-item">
            Color: <span>{item.color || "Natural"}</span>
          </div>
          <div className="spec-item">
            Status: <span style={{ color: item.available !== false ? "var(--accent-green)" : "var(--accent-red)" }}>
              {item.available !== false ? "In Stock" : "Reserved"}
            </span>
          </div>
        </div>

        <div className="card-footer">
          <div className="card-price-block">
            <h3>{item.price}</h3>
            <span className="card-meta">per cubic foot</span>
          </div>
          <button onClick={() => window.location.href = '/contact'}>Inquire</button>
        </div>
      </div>
    </div>
  );
}

export default Card;