import { useEffect, useState, useMemo } from "react";
import Card from "../components/molecule/card";
import CardData from "../sampleData/cardData";

const defaultImages = [
  "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600",
  "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600",
  "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600",
  "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600",
];

const mockups = [
  {
      _id: "mock-1",
      name: "Royal Indian Teak",
      type: "hardwood",
      description: "Prized for its natural durability, moisture resistance, and gorgeous golden grain.",
      pricePerUnit: 3200,
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600",
      origin: "Kerala, India",
      density: 660,
      color: "Golden Brown",
      available: true
  },
  {
      _id: "mock-2",
      name: "Himalayan Deodar",
      type: "softwood",
      description: "Highly aromatic, fine-textured cedar with natural resistance to decay and insects.",
      pricePerUnit: 1250,
      image: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600",
      origin: "Himachal, India",
      density: 510,
      color: "Honey White",
      available: true
  },
  {
      _id: "mock-3",
      name: "Premium Rosewood",
      type: "hardwood",
      description: "Elite sheesham with dark, bold patterns and excellent mechanical strength.",
      pricePerUnit: 2100,
      image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=600",
      origin: "Punjab, India",
      density: 780,
      color: "Dark Mahogany",
      available: false
  },
  {
      _id: "mock-4",
      name: "Bespoke White Oak",
      type: "hardwood",
      description: "Fleshy tone with outstanding density, widely favored for upscale structural floorings.",
      pricePerUnit: 2950,
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600",
      origin: "North USA",
      density: 750,
      color: "Cream Tan",
      available: true
  },
  {
      _id: "mock-5",
      name: "Eco Engineered Spruce",
      type: "engineered",
      description: "Multi-layered cross-laminated timber composite designed for high structural precision.",
      pricePerUnit: 890,
      image: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600",
      origin: "Assam, India",
      density: 480,
      color: "Pale Straw",
      available: true
  }
];

const WoodsPage = () => {
    const [woods, setWoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedType, setSelectedType] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("none");

    useEffect(() => {
        const fetchWoods = async () => {
            try {
                const token = localStorage.getItem("token");
                const headers = {};
                if (token) {
                    headers["Authorization"] = `Bearer ${token}`;
                }

                const response = await fetch("/api/woods", { headers });
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const data = await response.json();
                if (Array.isArray(data) && data.length > 0) {
                    setWoods(data);
                } else {
                    setWoods(mockups); // Fallback to mockups if empty
                }
            } catch (err) {
                console.warn("Failed to fetch woods from API, falling back to static specimen data:", err);
                setWoods(mockups);
            } finally {
                setLoading(false);
            }
        };

        fetchWoods();
    }, []);

    // Filter and Sort logic
    const filteredAndSortedWoods = useMemo(() => {
        let result = [...woods];

        // 1. Filter by category
        if (selectedType !== "all") {
            result = result.filter(item => 
                String(item.type || item.category || "").toLowerCase() === selectedType.toLowerCase()
            );
        }

        // 2. Search query (name, origin, color)
        if (searchQuery.trim() !== "") {
            const query = searchQuery.toLowerCase();
            result = result.filter(item => 
                String(item.name || item.title || "").toLowerCase().includes(query) ||
                String(item.origin || "").toLowerCase().includes(query) ||
                String(item.color || "").toLowerCase().includes(query)
            );
        }

        // 3. Sorting
        if (sortBy === "price-asc") {
            result.sort((a, b) => (a.pricePerUnit || 0) - (b.pricePerUnit || 0));
        } else if (sortBy === "price-desc") {
            result.sort((a, b) => (b.pricePerUnit || 0) - (a.pricePerUnit || 0));
        } else if (sortBy === "density-asc") {
            result.sort((a, b) => (a.density || 0) - (b.density || 0));
        } else if (sortBy === "density-desc") {
            result.sort((a, b) => (b.density || 0) - (a.density || 0));
        }

        return result;
    }, [woods, selectedType, searchQuery, sortBy]);

    if (loading) {
        return (
            <div className="woods-page" style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "60vh" }}>
                <div style={{ textAlign: "center" }}>
                    <div style={{ color: "var(--accent-gold)", fontFamily: "var(--font-serif)", fontSize: "1.4rem", fontWeight: "600", letterSpacing: "0.1em" }}>
                        ✧ Fetching Specimen Ledger ✧
                    </div>
                    <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginTop: "8px" }}>Loading premium wood collection...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="woods-page container">
            <div style={{ textAlign: "center", marginBottom: "50px" }}>
                <span className="hero-badge">Curated Inventory</span>
                <h1 style={{ fontSize: "2.8rem", marginBottom: "16px" }}>The Timber Specimen Collection</h1>
                <p style={{ color: "var(--text-secondary)", maxWidth: "600px", margin: "0 auto" }}>
                    Explore our range of premium softwoods, hardwoods, and engineered timber. Filter by type or search for specific origins.
                </p>
            </div>

            {/* Advanced Filters */}
            <div className="catalog-controls">
                <div className="filter-tabs">
                    {["all", "hardwood", "softwood", "engineered"].map((type) => (
                        <button
                            key={type}
                            className={`filter-tab ${selectedType === type ? "active" : ""}`}
                            onClick={() => setSelectedType(type)}
                        >
                            {type.charAt(0).toUpperCase() + type.slice(1)}
                        </button>
                    ))}
                </div>

                <div className="search-sort-bar">
                    <div className="search-input-wrap">
                        <svg className="search-icon-svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                        <input
                            type="text"
                            placeholder="Search name, origin, color..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    <select
                        className="sort-select"
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                    >
                        <option value="none">Sort: Default</option>
                        <option value="price-asc">Price: Low to High</option>
                        <option value="price-desc">Price: High to Low</option>
                        <option value="density-asc">Density: Low to High</option>
                        <option value="density-desc">Density: High to Low</option>
                    </select>
                </div>
            </div>

            {/* Grid */}
            {filteredAndSortedWoods.length > 0 ? (
                <div className="cards-grid">
                    {filteredAndSortedWoods.map((item, index) => {
                        const mappedItem = {
                            id: item._id || item.id || index,
                            title: item.name || item.title,
                            category: item.type || item.category || "Hardwood",
                            description: item.description,
                            price: item.pricePerUnit ? `₹${Number(item.pricePerUnit).toLocaleString("en-IN")}` : "₹3,200",
                            image: item.image || defaultImages[index % defaultImages.length],
                            origin: item.origin,
                            color: item.color,
                            density: item.density,
                            available: item.available
                        };
                        return <Card key={mappedItem.id} item={mappedItem} />;
                    })}
                </div>
            ) : (
                <div style={{ textAlign: "center", padding: "80px 20px", background: "var(--bg-secondary)", borderRadius: "12px", border: "1px solid var(--border-color)", margin: "40px 0" }}>
                    <div style={{ fontSize: "1.4rem", fontFamily: "var(--font-serif)", color: "var(--text-secondary)", marginBottom: "8px" }}>
                        No Matches Found
                    </div>
                    <p style={{ color: "var(--text-light)", fontSize: "0.9rem" }}>Try adjusting your search query or filter settings.</p>
                </div>
            )}
        </div>
    );
};

export default WoodsPage;