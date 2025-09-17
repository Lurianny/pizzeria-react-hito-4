// src/App.jsx - Versión Final con Rutas

import './App.css'
import { Routes, Route } from 'react-router-dom'

// Importamos los componentes y vistas
import Navbar from './components/Navbar'
import Home from './views/Home'
import Carrito from './views/Carrito'
import PizzaDetail from './views/PizzaDetail'

function App() {
  return (
    <>
      {/* El Navbar ahora estará presente en todas las páginas */}
      <Navbar />

      {/* Routes define el área donde el contenido cambiará según la URL */}
      <Routes>
        {/* Cada Route es una "página" o "vista" de nuestra aplicación */}
        
        {/* Ruta para la página de inicio */}
        <Route path="/" element={<Home />} />

        {/* Ruta para la página del carrito */}
        <Route path="/carrito" element={<Carrito />} />

        {/* Ruta para el detalle de una pizza específica */}
        {/* El ":id" es un parámetro dinámico. Cambiará según la pizza que elijamos. */}
        <Route path="/pizza/:id" element={<PizzaDetail />} />

        {/* Opcional: Una ruta "catch-all" para páginas no encontradas */}
        <Route path="*" element={<h1>404: Página no encontrada</h1>} />
      </Routes>
    </>
  )
}

export default App