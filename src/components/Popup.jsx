// Popup.jsx
import { useEffect } from "react";
import "./todo.css";

function Popup({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000); // Popup disparaît après 3 secondes
    return () => clearTimeout(timer);
  }, [onClose]);

  return <div className={`popup ${type}`}>{message}</div>;
}

export default Popup;
