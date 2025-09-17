// src/views/Home.jsx

import { useContext } from "react";
import { PizzaContext } from "../context/PizzaProvider";
import CardPizza from "../components/CardPizza";

export default function Home() {
  // Obtenemos la lista de pizzas desde el contexto
  const { pizzas } = useContext(PizzaContext);

  return (
    <>
      <header className="header">
        <h1>¡Pizzería Mamma Mía!</h1>
        <p>¡Tenemos las mejores pizzas que podrás encontrar!</p>
      </header>

      <main className="pizza-gallery">
        {/* Mapeamos el array de pizzas que viene del contexto */}
        {pizzas.map((pizza) => (
          <CardPizza key={pizza.id} pizza={pizza} />
        ))}
      </main>
    </>
  );
}