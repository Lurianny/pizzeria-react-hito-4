// src/components/CardPizza.jsx

import { useContext } from "react";
import { Link } from "react-router-dom";
import { PizzaContext } from "../context/PizzaProvider";

export default function CardPizza({ pizza }) {
  const { name, ingredients, price, img, id } = pizza;
  
  // Ahora también traemos el 'cart' y las funciones de incrementar/decrementar
  const { cart, addToCart, increment, decrement } = useContext(PizzaContext);

  // Buscamos si esta pizza ya está en el carrito para saber su cantidad
  const pizzaInCart = cart.find((item) => item.id === id);
  const quantity = pizzaInCart ? pizzaInCart.quantity : 0;

  return (
    <div className="card">
      <img src={img} alt={name} />
      <h2 className="card-title">{name}</h2>
      <div className="card-ingredients">
        <h4>Ingredientes:</h4>
        <ul>
          {ingredients.map((ingredient, index) => (
            <li key={index}>🍕 {ingredient}</li>
          ))}
        </ul>
      </div>
      <div className="card-footer">
        <h3>${price.toLocaleString("es-CL")}</h3>
        <div className="card-buttons">
          <Link to={`/pizza/${id}`} className="btn-details">
            Ver Más 👀
          </Link>
          
          {/* Lógica condicional para los botones */}
          {quantity > 0 ? (
            <div className="quantity-controls">
              <button className="btn-quantity" onClick={() => decrement(id)}>-</button>
              <span className="quantity-number">{quantity}</span>
              <button className="btn-quantity" onClick={() => increment(id)}>+</button>
            </div>
          ) : (
            <button className="btn-add" onClick={() => addToCart(pizza)}>
              Añadir 🛒
            </button>
          )}
        </div>
      </div>
    </div>
  );
}