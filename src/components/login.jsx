import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token); // stocke le JWT
      setError("");
      navigate("/todos"); // redirige vers la ToDoList
    } catch (err) {
      setError(err.response?.data?.error || "Erreur de communication avec le backend");
    }
  };

  return (
    <div className="login-container">
      <h2>Connexion</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Mot de passe"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Se connecter</button>

      {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

      <p style={{ marginTop: "15px", fontSize: "14px" }}>
        Pas encore inscrit ?{" "}
        <Link to="/register" style={{ color: "#0072ff", fontWeight: "bold" }}>
          S'inscrire
        </Link>
      </p>
    </div>
  );
}

export default Login;
