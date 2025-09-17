// src/components/Navbar.jsx

import { Link } from "react-router-dom";
import { useContext } from "react";
import { PizzaContext } from "../context/PizzaProvider";

export default function Navbar() {
  const { total } = useContext(PizzaContext);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        🍕 Pizzería Mamma Mía!
      </Link>
      <Link to="/carrito" className="navbar-cart">
        🛒 Carrito: ${total.toLocaleString("es-CL")}
      </Link>
    </nav>
  );
}