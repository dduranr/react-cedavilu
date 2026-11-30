import logo from '../assets/img/logo.png';
import Inicio from './Inicio';
import Preventa from './Preventa';
import Aspirantes from './Aspirantes';
import Aspirantes2 from './Aspirantes2';
import Profesiones from './Profesiones';
import {
    Link,               // Permite la navegación entre diferentes rutas de la SPA sin recargar la página completa.
    createBrowserRouter, // Configura el enrutador basado en objetos de configuración (soporta rutas hijas, loaders, etc).
    RouterProvider,     // Conecta y provee el enrutador configurado al árbol de componentes de React.
    Outlet              // Actúa como marcador de posición (placeholder) donde se renderiza el contenido de las rutas hijas de una ruta padre anidada.
} from 'react-router-dom';
import { aspirantesLoader } from '../loaders/aspirantesLoader';

/**
 * Componente MenuLayout
 * 
 * Estructura HTML que incluye el sidebar izquierdo y el área de contenido principal donde se renderizan las vistas dinámicas.
 * 
 * -----------------------------------------------------------------------------------------
 * ¿POR QUÉ EL CONTENIDO Y LAS RUTAS SE GESTIONAN AQUÍ EN Menu.jsx EN LUGAR DE App.jsx?
 * -----------------------------------------------------------------------------------------
 * Aunque intuitivamente se podría pensar que `App.jsx` debería manejar las rutas y el contenido principal,
 * en esta arquitectura modular de SPA se ha delegado esta responsabilidad a `Menu.jsx`:
 * 1. **Encapsulamiento del Enrutamiento:** `Menu.jsx` concentra todo lo referente al sistema de navegación 
 *    (`createBrowserRouter`, `RouterProvider`), aislando la configuración de rutas del componente raíz `App.jsx`.
 * 2. **MenuLayout Anidado con `<Outlet />`:** Dentro del componente `MenuLayout` (definido en este mismo archivo), 
 *    se encuentra la etiqueta `<main className="content-wrap contenido"><Outlet/></main>`. 
 *    - El componente `MenuLayout` actúa como la plantilla principal del menú de la página.
 *    - El componente `<Outlet />` funciona como el "hueco" o marcador de posición dinámico donde React Router 
 *      inyecta automáticamente la vista hija correspondiente según la URL actual (`/`, `/preventa`, `/aspirantes`, `/profesiones`).
 * 3. **Separación de Responsabilidades:** Al residir aquí, `Menu.jsx` no sólo dibuja el menú lateral de opciones, 
 *    sino que se convierte en el motor centralizador que vincula la barra de navegación con la renderización 
 *    del contenido dinámico de la aplicación.
 * 
 * @component
 * @returns {JSX.Element} Estructura HTML con el menú lateral y el contenedor principal.
 */
function MenuLayout() {

    return (
        <>
            <header className="menu-wrap sidebar">
                <figure className="user">
                    <div className="user-avatar">
                        <Link to="/" ><img className="w-100" src={logo} alt="Cedavilu Web Academy" /></Link>
                    </div>
                    <figcaption>
                        Cedavilu Web Academy
                    </figcaption>
                </figure>
                <nav>
                    <section className="menu">
                        <h3>Opciones</h3>
                        <ul>
                            <li>
                                <Link to="/">
                                    <i className="bi bi-building" style={{ fontSize: "1.2rem", color: "cornflowerblue" }}></i>
                                    - Inicio
                                </Link>
                            </li>
                            <li>
                                <Link to="/preventa">
                                    <i className="bi bi-building" style={{ fontSize: "1.2rem", color: "cornflowerblue" }}></i>
                                    - Preventa
                                </Link>
                            </li>
                            <li>
                                <Link to="/aspirantes">
                                    <i className="bi bi-person" style={{ fontSize: "1.2rem", color: "cornflowerblue" }}></i>
                                    - Aspirantes <sup>(React Router DOM)</sup>
                                </Link>
                            </li>
                            <li>
                                <Link to="/aspirantes2">
                                    <i className="bi bi-person" style={{ fontSize: "1.2rem", color: "cornflowerblue" }}></i>
                                    - Aspirantes <sup>(TanStack Query)</sup>
                                </Link>
                            </li>
                            <li>
                                <Link to="/profesiones">
                                    <i className="bi bi-list-check"></i>
                                    - Profesiones
                                </Link>
                            </li>
                            <li>
                                <Link to="#">
                                    <i className="bi bi-person-vcard" style={{ fontSize: "1.2rem", color: "cornflowerblue" }}></i>
                                    - Postulate aquí
                                </Link>
                            </li>
                            <li>
                                <Link to="#">
                                    <i className="bi bi-chat-left-text"></i>
                                    - Contacto
                                </Link>
                            </li>
                        </ul>
                    </section>
                </nav>
            </header>
            <main className="content-wrap contenido">
                <Outlet/>
            </main>
        </>
    )
}

/**
 * Componente Menu
 * 
 * Define la configuración central del enrutamiento de la aplicación utilizando `createBrowserRouter`
 * y provee a React el contexto de rutas mediante `RouterProvider`. También define el listado estático
 * de profesiones que se pasa como propiedad a la vista de profesiones.
 * 
 * @component
 * @returns {JSX.Element} Proveedor de rutas configurado para la aplicación.
 */
function Menu() {
    const profesiones = [
        {
            id: 1,
            nombre: 'Desarrollador web'
        },
        {
            id: 2,
            nombre: 'Mecánico'
        },
        {
            id: 3,
            nombre: 'Profesor'
        },
        {
            id: 4,
            nombre: 'Abogado'
        },
        {
            id: 5,
            nombre: 'Diseñador'
        }
    ]
    
    const router = createBrowserRouter([
        {
            path: '/',
            element : <MenuLayout/>,
            children : [
                {
                    index: true,
                    element: <Inicio/>
                },
                {
                    path: 'preventa',
                    element: <Preventa/>
                },
                {
                    path: 'aspirantes',
                    element: <Aspirantes/>,
                    loader: aspirantesLoader
                },
                {
                    path: 'aspirantes2',
                    element: <Aspirantes2/>
                },
                {
                    path: 'profesiones',
                    element: <Profesiones listado={profesiones}/>
                }
            ]
        }
    ])
    return <RouterProvider router={router}/>;
}   
export default Menu;