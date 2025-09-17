// src/views/PizzaDetail.jsx

import { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { PizzaContext } from "../context/PizzaProvider";

export default function PizzaDetail() {
  const { id } = useParams(); // Hook para obtener el parámetro de la URL (el id)
  const { pizzas, addToCart } = useContext(PizzaContext);
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    // Buscamos la pizza que coincida con el id de la URL
    const pizzaEncontrada = pizzas.find((p) => p.id === id);
    if (pizzaEncontrada) {
      setPizza(pizzaEncontrada);
    }
  }, [id, pizzas]);

  // Si aún no se encuentra la pizza, mostramos un mensaje de carga
  if (!pizza) {
    return <div>Cargando pizza...</div>;
  }

  const { name, desc, img, ingredients, price } = pizza;

  return (
    <div className="pizza-detail-container">
      <div className="pizza-detail-card">
        <img src={img} alt={name} className="pizza-detail-img" />
        <div className="pizza-detail-info">
          <h2>{name}</h2>
          <p>{desc}</p>
          <h4>Ingredientes:</h4>
          <ul>
            {ingredients.map((ingredient, index) => (
              <li key={index}>🍕 {ingredient}</li>
            ))}
          </ul>
          <div className="pizza-detail-footer">
            <h3>Precio: ${price.toLocaleString("es-CL")}</h3>
            <button className="btn-add" onClick={() => addToCart(pizza)}>
              Añadir 🛒
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}