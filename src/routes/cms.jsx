import { useEffect, useState, useMemo } from "react";
import { FaEdit, FaTrash, FaPlus, FaSignOutAlt, FaTractor, FaBoxOpen } from "react-icons/fa";
import Modal from 'react-bootstrap/Modal';

const CMS = () => {
    const [data, setData] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [id, setId] = useState(null);
    const [idData, setIdData] = useState(null);

    // Form states
    const [name, setName] = useState("");
    const [type, setType] = useState("hardwood");
    const [origin, setOrigin] = useState("");
    const [color, setColor] = useState("");
    const [density, setDensity] = useState("");
    const [pricePerUnit, setPricePerUnit] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");
    const [available, setAvailable] = useState(true);

    // Modals
    const [show, setShow] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [showEdit, setShowEdit] = useState(false);

    const handleClose = () => setShow(false);
    const handleShowAdd = () => {
        setName("");
        setType("hardwood");
        setOrigin("");
        setColor("");
        setDensity("");
        setPricePerUnit("");
        setDescription("");
        setImage("");
        setAvailable(true);
        setShow(true);
    };

    const handleCloseDelete = () => setShowDelete(false);
    const handleShowDelete = (itemId) => {
        setId(itemId);
        setShowDelete(true);
    };

    const handleCloseEdit = () => setShowEdit(false);
    const handleShowEdit = (item) => {
        setIdData(item);
        setName(item.name || "");
        setType(item.type || "hardwood");
        setOrigin(item.origin || "");
        setColor(item.color || "");
        setDensity(item.density || "");
        setPricePerUnit(item.pricePerUnit || "");
        setDescription(item.description || "");
        setImage(item.image || "");
        setAvailable(item.available !== false);
        setShowEdit(true);
    };

    // GET API
    const callAPI = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch("/api/woods", {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });

            const result = await response.json();
            if (response.ok && Array.isArray(result)) {
                setData(result);
            }
        } catch (error) {
            console.error("Fetch inventory error:", error);
        }
    };

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) {
            window.location.href = "/login";
        } else {
            callAPI();
        }
    }, []);

    // POST API
    const callPostAPI = async (e) => {
        e.preventDefault();
        try {
            const raw = {
                name,
                type,
                origin: origin || "India",
                color: color || "Natural",
                density: density ? Number(density) : 660,
                pricePerUnit: pricePerUnit ? Number(pricePerUnit) : 3200,
                description: description || "Premium timber grade.",
                available: !!available,
                image: image || "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600",
            };

            const token = localStorage.getItem("token");
            const response = await fetch("/api/woods", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(raw),
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || `HTTP error! Status: ${response.status}`);
            }

            handleClose();
            callAPI();
        } catch (error) {
            console.error("Create error:", error);
            alert(error.message);
        }
    };

    // DELETE API
    const callDeleteAPI = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch("/api/woods/" + id, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || `HTTP error! Status: ${response.status}`);
            }

            handleCloseDelete();
            callAPI();
        } catch (error) {
            console.error("Delete error:", error);
            alert(error.message);
        }
    };

    // EDIT API
    const callEditAPI = async (e) => {
        e.preventDefault();
        try {
            const raw = {
                name,
                type,
                origin,
                color,
                density: density ? Number(density) : null,
                pricePerUnit: pricePerUnit ? Number(pricePerUnit) : null,
                description,
                available: !!available,
                image
            };
            
            const token = localStorage.getItem("token");
            const response = await fetch("/api/woods/" + idData?._id, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(raw),
            });

            if (!response.ok) {
                const errData = await response.json().catch(() => ({}));
                throw new Error(errData.error || `HTTP error! Status: ${response.status}`);
            }

            handleCloseEdit();
            callAPI();
        } catch (error) {
            console.error("Edit error:", error);
            alert(error.message);
        }
    };

    // Stats calculations
    const stats = useMemo(() => {
        if (!Array.isArray(data) || data.length === 0) {
            return { total: 0, avgDensity: 0, availableCount: 0 };
        }
        const total = data.length;
        const sumDensity = data.reduce((acc, curr) => acc + (Number(curr.density) || 0), 0);
        const avgDensity = Math.round(sumDensity / total);
        const availableCount = data.filter(item => item.available !== false).length;

        return { total, avgDensity, availableCount };
    }, [data]);

    // Search filter
    const filteredData = useMemo(() => {
        if (!searchQuery.trim()) return data;
        const q = searchQuery.toLowerCase();
        return data.filter(item => 
            String(item.name || "").toLowerCase().includes(q) ||
            String(item.origin || "").toLowerCase().includes(q) ||
            String(item.color || "").toLowerCase().includes(q)
        );
    }, [data, searchQuery]);

    const handleLogout = () => {
        localStorage.clear();
        window.location.href = "/";
    };

    return (
        <div className="container" style={{ padding: "40px 0" }}>
            
            {/* Dashboard Title Header */}
            <div className="cms-header-row">
                <div>
                    <span className="hero-badge">Administration Portal</span>
                    <h1 style={{ fontSize: "2.5rem" }}>Timber Specimen Ledger</h1>
                </div>
                <button className="btn-outline" onClick={handleLogout} style={{ display: "flex", alignItems: "center", gap: "8px", border: "1.5px solid var(--accent-red)", color: "var(--accent-red)" }}>
                    <FaSignOutAlt /> Log Out Portal
                </button>
            </div>

            {/* Dashboard Stats */}
            <div className="cms-stats-grid">
                <div className="cms-stat-card">
                    <p>Total Graded Species</p>
                    <h3>{stats.total} Specimens</h3>
                </div>
                <div className="cms-stat-card">
                    <p>Average Density</p>
                    <h3>{stats.avgDensity ? `${stats.avgDensity} kg/m³` : "0 kg/m³"}</h3>
                </div>
                <div className="cms-stat-card">
                    <p>Available Varieties</p>
                    <h3>{stats.availableCount} in stock</h3>
                </div>
            </div>

            <div className="table-wrapper">
                {/* Search and Add buttons */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px", gap: "16px", flexWrap: "wrap" }}>
                    <div className="search-input-wrap">
                        <svg className="search-icon-svg" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                        <input
                            type="text"
                            placeholder="Filter ledger entries..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={{ width: "300px" }}
                        />
                    </div>

                    <button className="btn-gold" onClick={handleShowAdd}>
                        <FaPlus /> Add New Specimen
                    </button>
                </div>

                {/* Ledger Table */}
                <div className="table-container">
                    <table className="custom-table">
                        <thead>
                            <tr>
                                <th>Specimen Name</th>
                                <th>Classification</th>
                                <th>Origin Depot</th>
                                <th>Grain Color</th>
                                <th>Density (kg/m³)</th>
                                <th>Price (Per Unit)</th>
                                <th>Status</th>
                                <th style={{ textAlign: "center" }}>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredData.length > 0 ? (
                                filteredData.map((item, index) => (
                                    <tr key={item._id || item.id || index}>
                                        <td style={{ fontWeight: "600", color: "var(--text-primary)" }}>{item.name}</td>
                                        <td style={{ textTransform: "capitalize" }}>{item.type || "Hardwood"}</td>
                                        <td>{item.origin || "India"}</td>
                                        <td>
                                            <span className="color-badge">
                                                {item.color || "Natural"}
                                            </span>
                                        </td>
                                        <td>{item.density ? `${item.density} kg/m³` : "660 kg/m³"}</td>
                                        <td style={{ fontWeight: "700", color: "var(--accent-primary)" }}>
                                            ₹ {item.pricePerUnit ? Number(item.pricePerUnit).toLocaleString("en-IN") : "3,200"}
                                        </td>
                                        <td>
                                            <span style={{ color: item.available !== false ? "var(--accent-green)" : "var(--accent-red)", fontWeight: "600", fontSize: "0.85rem" }}>
                                                {item.available !== false ? "● Available" : "● Reserved"}
                                            </span>
                                        </td>
                                        <td className="action-buttons" style={{ justifyContent: "center" }}>
                                            <button className="edit-btn" onClick={() => handleShowEdit(item)}>
                                                <FaEdit /> Edit
                                            </button>
                                            <button className="delete-btn" onClick={() => handleShowDelete(item._id)}>
                                                <FaTrash /> Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="8" style={{ textAlign: "center", padding: "48px", color: "var(--text-light)" }}>
                                        No timber specimen cataloged. Click "Add New Specimen" to create one.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal: Add Specimen */}
            <Modal show={show} onHide={handleClose} centered>
                <form onSubmit={callPostAPI}>
                    <Modal.Header closeButton>
                        <Modal.Title>Grading Registry — Add Specimen</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <label>Specimen Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Malabar Teak" required />
                        
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                            <div>
                                <label>Classification</label>
                                <select value={type} onChange={(e) => setType(e.target.value)}>
                                    <option value="hardwood">Hardwood</option>
                                    <option value="softwood">Softwood</option>
                                    <option value="engineered">Engineered</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label>Availability</label>
                                <select value={available ? "true" : "false"} onChange={(e) => setAvailable(e.target.value === "true")}>
                                    <option value="true">In Stock</option>
                                    <option value="false">Reserved</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                            <div>
                                <label>Origin Depot</label>
                                <input type="text" value={origin} onChange={(e) => setOrigin(e.target.value)} placeholder="e.g. Kerala, India" />
                            </div>
                            <div>
                                <label>Grain Color</label>
                                <input type="text" value={color} onChange={(e) => setColor(e.target.value)} placeholder="e.g. Golden Brown" />
                            </div>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                            <div>
                                <label>Density (kg/m³)</label>
                                <input type="number" value={density} onChange={(e) => setDensity(e.target.value)} placeholder="e.g. 660" />
                            </div>
                            <div>
                                <label>Price (per cubic ft)</label>
                                <input type="number" value={pricePerUnit} onChange={(e) => setPricePerUnit(e.target.value)} placeholder="e.g. 3200" />
                            </div>
                        </div>

                        <label>Image URL (Optional)</label>
                        <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://images.unsplash.com/..." />

                        <label>Ledger Description</label>
                        <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Provide grading, grain qualities, or kiln-drying details..." style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border-color-strong)", background: "var(--bg-primary)", color: "var(--text-primary)", borderRadius: "6px" }}></textarea>
                    </Modal.Body>
                    <Modal.Footer>
                        <button type="button" className="hero-btn secondary" onClick={handleClose}>
                            Cancel
                        </button>
                        <button type="submit" className="btn">
                            Record Specimen
                        </button>
                    </Modal.Footer>
                </form>
            </Modal>

            {/* Modal: Edit Specimen */}
            <Modal show={showEdit} onHide={handleCloseEdit} centered>
                <form onSubmit={callEditAPI}>
                    <Modal.Header closeButton>
                        <Modal.Title>Ledger Audit — Edit Specimen</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                        <label>Specimen Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                            <div>
                                <label>Classification</label>
                                <select value={type} onChange={(e) => setType(e.target.value)}>
                                    <option value="hardwood">Hardwood</option>
                                    <option value="softwood">Softwood</option>
                                    <option value="engineered">Engineered</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label>Availability</label>
                                <select value={available ? "true" : "false"} onChange={(e) => setAvailable(e.target.value === "true")}>
                                    <option value="true">In Stock</option>
                                    <option value="false">Reserved</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                            <div>
                                <label>Origin Depot</label>
                                <input type="text" value={origin} onChange={(e) => setOrigin(e.target.value)} />
                            </div>
                            <div>
                                <label>Grain Color</label>
                                <input type="text" value={color} onChange={(e) => setColor(e.target.value)} />
                            </div>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                            <div>
                                <label>Density (kg/m³)</label>
                                <input type="number" value={density} onChange={(e) => setDensity(e.target.value)} />
                            </div>
                            <div>
                                <label>Price (per cubic ft)</label>
                                <input type="number" value={pricePerUnit} onChange={(e) => setPricePerUnit(e.target.value)} />
                            </div>
                        </div>

                        <label>Image URL</label>
                        <input type="text" value={image} onChange={(e) => setImage(e.target.value)} />

                        <label>Ledger Description</label>
                        <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} style={{ width: "100%", padding: "10px 14px", border: "1px solid var(--border-color-strong)", background: "var(--bg-primary)", color: "var(--text-primary)", borderRadius: "6px" }}></textarea>
                    </Modal.Body>
                    <Modal.Footer>
                        <button type="button" className="hero-btn secondary" onClick={handleCloseEdit}>
                            Cancel
                        </button>
                        <button type="submit" className="btn">
                            Save Audit Changes
                        </button>
                    </Modal.Footer>
                </form>
            </Modal>

            {/* Modal: Delete Confirmation */}
            <Modal show={showDelete} onHide={handleCloseDelete} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Depot Inventory Removal</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p style={{ margin: 0, color: "var(--text-secondary)" }}>
                        Are you sure you want to permanently remove this timber specimen from the Sylvan Ledger? This action is immediate and cannot be rolled back.
                    </p>
                </Modal.Body>
                <Modal.Footer>
                    <button type="button" className="hero-btn secondary" onClick={handleCloseDelete}>
                        Cancel
                    </button>
                    <button type="button" className="btn" style={{ background: "linear-gradient(90deg, #c25959, #b23b3b)" }} onClick={callDeleteAPI}>
                        Confirm Delete
                    </button>
                </Modal.Footer>
            </Modal>
        </div>
    );
};

export default CMS;