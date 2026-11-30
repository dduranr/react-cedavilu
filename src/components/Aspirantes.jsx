import { useLoaderData } from "react-router-dom";
import AspirantesCard from "./AspirantesCard";

/**
 * Componente Aspirantes
 * 
 * Se encarga de mostrar la vista de aspirantes en la interfaz de usuario.
 * 
 * EXPLICACIÓN DETALLADA (React Router y Datos):
 * 1. ¿De dónde vienen los datos de la constante "aspirantes" si no hay llamadas a API aquí?
 *    En esta arquitectura basada en React Router DOM (configurada en Menu.jsx), las rutas pueden tener
 *    asociada una función llamada `loader` (en este caso, `aspirantesLoader`). React Router ejecuta dicho
 *    loader ANTES de renderizar este componente. Los datos obtenidos por el loader se almacenan y se 
 *    recuperan aquí instantáneamente utilizando el hook `useLoaderData()`. Por eso no verás un `fetch` 
 *    o llamada a servicio en este archivo.
 * 
 * 2. Uso de la propiedad "key" en el mapeo:
 *    Al iterar el arreglo con `.map()`, se pasa `<AspirantesCard key={aspirante.id} aspirante={aspirante} />`.
 *    Es importante notar que:
 *    - `key` es una prop reservada e interna de React (no forma parte de los argumentos explícitos 
 *      destructurados en `AspirantesCard`). React la utiliza exclusivamente para identificar de forma 
 *      única cada elemento de la lista y optimizar el rendimiento del DOM virtual al actualizar, 
 *      insertar o eliminar elementos.
 *    - `aspirante` es la propiedad real (prop) definida y recibida por `AspirantesCard`.
 * 
 * @component
 * @returns {JSX.Element} Sección HTML que contiene el listado de aspirantes en tarjetas.
 */
function Aspirantes() {
    const aspirantes = useLoaderData() ?? [];
    
    return (
        <>
            <section className="content">
                <h2>Aspirantes</h2>
                <article className="person-boxes">
                    {
                        aspirantes.map((aspirante)=>(
                            <AspirantesCard 
                                key={aspirante.id}
                                aspirante={aspirante}
                            />    
                        ))
                    }
                </article>
            </section>
        </>
    );
}
export default Aspirantes;