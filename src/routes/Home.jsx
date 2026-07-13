import { useEffect, useState } from "react";
import CardData from "../sampleData/cardData";
import Card from "../components/molecule/card";

const defaultImages = [
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600",
  "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600",
  "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600",
  "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600",
];

const Home = () => {
    // Select the first 3 cards as featured items for the Home page (fallback)
    const [featuredItems, setFeaturedItems] = useState([]);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const token = localStorage.getItem("token");
                const headers = {};
                if (token) {
                    headers["Authorization"] = `Bearer ${token}`;
                }
                const response = await fetch("/api/woods", { headers });
                if (response.ok) {
                    const data = await response.json();
                    if (Array.isArray(data) && data.length > 0) {
                        const formatted = data.slice(0, 3).map((item, index) => ({
                            id: item._id || item.id || index,
                            title: item.name,
                            category: item.type || "Hardwood",
                            description: item.description,
                            price: item.pricePerUnit ? `₹${item.pricePerUnit}` : "₹3,200",
                            image: item.image || defaultImages[index % defaultImages.length],
                            origin: item.origin,
                            color: item.color,
                            density: item.density,
                            available: item.available
                        }));
                        setFeaturedItems(formatted);
                    } else {
                        // Empty database -> use curated mockups
                        setDefaultFallback();
                    }
                } else {
                    setDefaultFallback();
                }
            } catch (err) {
                console.error("Failed to fetch featured woods, using fallback:", err);
                setDefaultFallback();
            }
        };

        const setDefaultFallback = () => {
            const mockups = [
                {
                    id: "mock-1",
                    title: "Royal Indian Teak",
                    category: "Hardwood",
                    description: "Prized for its natural durability, moisture resistance, and gorgeous golden grain.",
                    price: "₹3,200",
                    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600",
                    origin: "Kerala, India",
                    density: 660,
                    color: "Golden Brown",
                    available: true
                },
                {
                    id: "mock-2",
                    title: "Himalayan Deodar",
                    category: "Softwood",
                    description: "Highly aromatic, fine-textured cedar with natural resistance to decay and insects.",
                    price: "₹1,250",
                    image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600",
                    origin: "Himachal, India",
                    density: 510,
                    color: "Honey White",
                    available: true
                },
                {
                    id: "mock-3",
                    title: "Premium Rosewood",
                    category: "Hardwood",
                    description: "Elite sheesham with dark, bold patterns and excellent mechanical strength.",
                    price: "₹2,100",
                    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600",
                    origin: "Punjab, India",
                    density: 780,
                    color: "Dark Mahogany",
                    available: false
                }
            ];
            setFeaturedItems(mockups);
        };

        fetchFeatured();
    }, []);

    return (
        <>
            {/* Hero Showcase Section */}
            <div className="container hero-showcase">
                <div className="hero-layout">
                    <div className="hero-copy">
                        <span className="hero-badge">Exquisite Timber Specialists</span>
                        <h1>Sourcing Nature's Finest Specimen</h1>
                        <p>
                            From noble teak to resilient Himalayan deodar, Sylvan Woods curated collection provides unparalleled strength, rich textures, and architectural integrity for designers and artisans.
                        </p>
                        <div className="hero-actions">
                            <a href="/woods" className="btn-gold">Explore Specimen</a>
                            <a href="/about" className="btn-outline">Our Heritage</a>
                        </div>
                        <ul className="hero-highlights">
                            <li>Sustainable Harvesting</li>
                            <li>Kiln-Dried Graded</li>
                            <li>Ethically Sourced</li>
                        </ul>
                    </div>
                    <div className="hero-visual">
                        <img 
                            src="https://images.unsplash.com/photo-1448375240586-882707db888b?w=800" 
                            alt="Premium Timber Log Materials" 
                        />
                        <div className="hero-preview-card">
                            <p>Featured Specimen</p>
                            <h3>Indian Rosewood</h3>
                            <span>Heavy-density hardwood</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Editorial Brand Narrative */}
            <div className="home-description">
                <div className="home-title">
                    <img 
                        src="https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=120" 
                        alt="Forestry Logo Symbol" 
                        className="home-logo" 
                    />
                    <h1>Gracing Architecture With Timber Integrity</h1>
                    <p className="subtitle">Since 1988 • Premium Timber Purveyors</p>
                </div>
                <p className="main-text">
                    For generations, seasoned timber has added structure, warmth, and artistic character to human spaces. At Sylvan Woods, we source noble logs directly from local Himalayan and southern forests under certified sustainability directives. Every specimen is carefully cut, moisture-inspected, and air-seasoned to ensure that your bespoke furniture or structural architecture remains timeless, resilient, and visually stunning.
                </p>
            </div>

            {/* Featured Items Section */}
            <div className="container">
                <div className="section-heading">
                    <div>
                        <span className="hero-badge">Curated Selection</span>
                        <h2>Featured Specimen</h2>
                    </div>
                    <p>A handpicked selection of our most popular and versatile timber species, currently cataloged in our ledger.</p>
                </div>

                <div className="cards-grid">
                    {featuredItems.map((item) => (
                        <Card key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </>
    );
};

export default Home;