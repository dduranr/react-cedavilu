/**
 * Archivo de entrada principal (Entry Point) de la aplicación React 19.
 * 
 * Este archivo es el puente fundamental entre el ecosistema de JavaScript/React y el DOM del navegador.
 * Se encarga de tomar el componente raíz de la aplicación y montarlo dentro del documento HTML.
 */

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.jsx'


const queryClient = new QueryClient({})

/**
 * Montaje de la aplicación en el DOM:
 * 
 * 1. `document.getElementById('root')`: Busca el elemento contenedor principal definido en `index.html`.
 * 2. `createRoot(...)`: Es la función encargada de tomar control de un elemento del DOM para dibujar allí toda la interfaz de React.
 * 3. `.render(...)`: Dibuja los componentes en pantalla aplicando el siguiente árbol:
 *    - `<StrictMode>`: Herramienta de desarrollo que ayuda a detectar prácticas obsoletas, efectos secundarios 
 *      mal estructurados y advertencias de buenas prácticas ejecutando verificaciones adicionales.
*    - `<QueryClientProvider>`: Es la herramienta TanStack Query para  
*    - `<App />`: Componente raíz principal que contiene la estructura visual y de navegación del dashboard.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
)
