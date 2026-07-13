import { useEffect, useState } from "react";

function Header() {
  const [hasToken, setHasToken] = useState(false);

  useEffect(() => {
    setHasToken(!!localStorage.getItem("token"));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <header className="header">
      <div className="logo">
        <a href="/" className="logo-link">
          <h2>Sylvan <span>Woods</span></h2>
        </a>
      </div>

      <nav>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li><a href="/about">About Us</a></li>
          <li><a href="/woods">Woods Specimen</a></li>
          <li><a href="/contact">Contact</a></li>
          {hasToken ? (
            <li><a href="/cms" style={{ color: "var(--accent-gold)", fontWeight: "600" }}>CMS Ledger</a></li>
          ) : (
            <li><a href="/login">Portal Login</a></li>
          )}
        </ul>
      </nav>
      
      {hasToken && (
        <button className="btn-gold" onClick={handleLogout} style={{ padding: "8px 18px", fontSize: "0.85rem" }}>
          Log Out
        </button>
      )}
    </header>
  );
}

export default Header;