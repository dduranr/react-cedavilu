import Acceso from "./components/Acceso";
import Menu from "./components/Menu";

/**
 * Componente App
 * 
 * Es el componente principal (raíz) de la aplicación. Agrupa la estructura macro del dashboard,
 * unificando la barra lateral superior/de acceso (`<Acceso/>`) y el sistema de navegación y menú principal (`<Menu/>`).
 * 
 * -----------------------------------------------------------------------------------------
 * ¿POR QUÉ EL ÁREA DE CONTENIDO Y LAS RUTAS NO SE DEFINEN AQUÍ EN App.jsx?
 * -----------------------------------------------------------------------------------------
 * A primera vista, parecería más lógico definir las rutas y el área de contenido principal directamente
 * en `App.jsx`. Sin embargo, en esta arquitectura de Single Page Application (SPA) con React Router DOM:
 * 1. **Centralización del Enrutador:** `App.jsx` actúa exclusivamente como un contenedor contenedor macro 
 *    de layout global del dashboard.
 * 2. **Delegación de Rutas en Menu.jsx:** Toda la lógica del sistema de rutas (`createBrowserRouter`, 
 *    `RouterProvider`), la estructura visual con el menú lateral (`Layout`) y el marcador de posición 
 *    dinámico (`Outlet`) están encapsulados deliberadamente dentro de `Menu.jsx`. 
 * 3. De esta forma, `Menu.jsx` asume la responsabilidad completa de gestionar la navegación y el renderizado 
 *    condicional de las diferentes vistas (`Inicio`, `Preventa`, `Aspirantes`, `Profesiones`), manteniendo 
 *    a `App.jsx` limpio y enfocado sólo en ensamblar los bloques principales del dashboard.
 * 
 * @component
 * @returns {JSX.Element} Contenedor principal con el layout general del dashboard.
 */
function App() {
  return(
    <>
      <div className="dashboard">
        <Acceso/>
        <Menu/>
      </div>
    </>
  )
}

export default App;