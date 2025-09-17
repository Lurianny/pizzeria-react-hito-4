// src/main.jsx - Versión para Fase 4

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// 1. Importamos BrowserRouter
import { BrowserRouter } from 'react-router-dom'
import PizzaProvider from './context/PizzaProvider.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 2. Envolvemos todo con BrowserRouter */}
    <BrowserRouter>
      <PizzaProvider>
        <App />
      </PizzaProvider>
    </BrowserRouter>
  </React.StrictMode>,
)