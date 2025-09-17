// src/views/Carrito.jsx

import { useContext } from "react";
import { PizzaContext } from "../context/PizzaProvider";

export default function Carrito() {
  const { cart, increment, decrement, total } = useContext(PizzaContext);

  return (
    <div className="cart-container">
      <h2>Detalles del pedido:</h2>
      <div className="cart-items">
        {cart.length === 0 ? (
          <p>Tu carrito de compras está vacío.</p>
        ) : (
          cart.map((item) => (
            // Cada item del carrito se renderiza aquí
            <div key={item.id} className="cart-item">
              <img src={item.img} alt={item.name} className="cart-item-img" />
              <h4 className="cart-item-name">{item.name}</h4>
              
              {/* Estos son los controles que no se veían bien */}
              <div className="cart-item-controls">
                <button className="btn-quantity" onClick={() => decrement(item.id)}>-</button>
                <span className="quantity-number">{item.quantity}</span>
                <button className="btn-quantity" onClick={() => increment(item.id)}>+</button>
              </div>

              <p className="cart-item-price">
                ${(item.price * item.quantity).toLocaleString("es-CL")}
              </p>
            </div>
          ))
        )}
      </div>
      <h2 className="cart-total">Total: ${total.toLocaleString("es-CL")}</h2>
      <button className="btn-pay">Ir a Pagar</button>
    </div>
  );
}