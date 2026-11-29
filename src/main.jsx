{/*
  Éste es el archivo de entrada principal de tu aplicación. Su única misión es conectar tu aplicación React con el HTML del navegador y envolverla con las herramientas esenciales (como el sistema de rutas) antes de mostrarla en pantalla.

  Sobre los import's
    StrictMode
      Importa una herramienta de desarrollo de React que no dibuja nada en pantalla, pero audita tu código para advertirte si estás usando prácticas obsoletas o cometiendo errores sutiles.
    createRoot
      Importa la función encargada de tomar control de un elemento del DOM (el HTML) para dibujar allí toda la interfaz de React.
    BrowserRouter
      Importa el componente proveedor de rutas. Es el encargado de escuchar los cambios en la barra de direcciones (URL) del navegador usando la API de historial HTML5 sin recargar la página.
    App
      Importa tu componente principal, que es la raíz visual desde donde nacen todas tus páginas y componentes, o sea, todo el HTML.
*/}
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


{/*
  Dentro de .render() los componentes están anidados como capas de cebolla, donde cada capa exterior le da poderes a las interiores:
    <StrictMode>
      Envuelve toda la app durante el desarrollo. Para detectar efectos secundarios mal escritos, ejecuta tus componentes dos veces seguidas en modo desarrollo.
    <App/>
      Tu aplicación: Es el componente principal donde definirás tus rutas y estructura visual.
*/}
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
