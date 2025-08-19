import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/login";
import Register from "./components/register";
import ToDoList from "./components/ToDoList";
import Navbar from "./components/navbar";
import PrivateRoute from "./components/PrivateRoute";

const App = () => {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route
                    path="/todos"
                    element={
                        <PrivateRoute>
                            <ToDoList />
                        </PrivateRoute>
                    }
                />
                <Route path="*" element={<Login />} />
            </Routes>
        </Router>
    );
} ;

export default App;
