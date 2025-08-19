import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./navbar.css";

const Navbar = () => {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <h1>ToDo App</h1>
            <div>
                <button onClick={logout}>Se déconnecter</button>
            </div>
        </nav>
    );
};

export default Navbar;
