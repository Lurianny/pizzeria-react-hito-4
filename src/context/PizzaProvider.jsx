// src/context/PizzaProvider.jsx

import { createContext, useState, useEffect } from "react";

export const PizzaContext = createContext();

const PizzaProvider = ({ children }) => {
  const [pizzas, setPizzas] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const getPizzas = async () => {
      const res = await fetch("/pizzas.json");
      const data = await res.json();
      setPizzas(data);
    };
    getPizzas();
  }, []);

  const addToCart = (pizza) => {
    const existingPizzaIndex = cart.findIndex((item) => item.id === pizza.id);

    if (existingPizzaIndex !== -1) {
      const newCart = [...cart];
      newCart[existingPizzaIndex].quantity++;
      setCart(newCart);
    } else {
      setCart([...cart, { ...pizza, quantity: 1 }]);
    }
  };

  const increment = (id) => {
    const newCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    );
    setCart(newCart);
  };

  const decrement = (id) => {
    const newCart = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item
    ).filter(item => item.quantity > 0);
    setCart(newCart);
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <PizzaContext.Provider
      value={{
        pizzas,
        cart,
        addToCart,
        increment,
        decrement,
        total,
      }}
    >
      {children}
    </PizzaContext.Provider>
  );
};

export default PizzaProvider;