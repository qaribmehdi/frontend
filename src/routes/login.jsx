import { useState } from "react";

const Login = () => {
    const [isRegisterMode, setIsRegisterMode] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [successMsg, setSuccessMsg] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAuth = async (e) => {
        e.preventDefault();
        setErrorMsg("");
        setSuccessMsg("");
        
        if (!email || !password || (isRegisterMode && !name)) {
            setErrorMsg("All fields are required");
            return;
        }

        setLoading(true);
        try {
            const endpoint = isRegisterMode ? "/api/auth/register" : "/api/auth/login";
            const payload = isRegisterMode 
                ? { name, email, password } 
                : { email, password };

            const response = await fetch(endpoint, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result?.error || `HTTP error! Status: ${response.status}`);
            }

            if (isRegisterMode) {
                setSuccessMsg("Registration successful! Switching to Login portal...");
                setIsRegisterMode(false);
                setName("");
                setPassword("");
            } else {
                localStorage.setItem("token", result?.token);
                window.location.href = "/cms";
            }
        } catch (error) {
            console.error("Auth error:", error);
            setErrorMsg(error.message || "Authentication failed. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page-container">
            <div className="login-card">
                <h2>{isRegisterMode ? "Sylvan Registry" : "Sylvan Portal"}</h2>
                <p className="subtitle">
                    {isRegisterMode 
                        ? "Register your client credentials to access timber ledgers" 
                        : "Enter your secure credentials to manage forestry specimen"}
                </p>

                {errorMsg && <div className="login-error">{errorMsg}</div>}
                {successMsg && <div style={{ color: "var(--accent-green)", backgroundColor: "rgba(63, 122, 90, 0.08)", border: "1px solid rgba(63, 122, 90, 0.15)", borderRadius: "6px", padding: "12px", marginBottom: "20px", fontSize: "0.85rem", textAlign: "center" }}>{successMsg}</div>}

                <form onSubmit={handleAuth}>
                    {isRegisterMode && (
                        <>
                            <label>Representative Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Architect Dev Sharma"
                                required
                            />
                        </>
                    )}

                    <label>Email Address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. dev@sylvanwoods.com"
                        required
                    />

                    <label>Security Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Verifying..." : (isRegisterMode ? "Create Client Account" : "Access Portal")}
                    </button>
                </form>

                <div className="login-toggle">
                    {isRegisterMode ? (
                        <p>Already registered? <span onClick={() => { setIsRegisterMode(false); setErrorMsg(""); }}>Portal Login</span></p>
                    ) : (
                        <p>New representative? <span onClick={() => { setIsRegisterMode(true); setErrorMsg(""); }}>Registry Signup</span></p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Login;
