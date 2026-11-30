import AspirantesCard from "./AspirantesCard";
import { useQuery } from "@tanstack/react-query";
import { fetchAspirantes } from "../services/aspirantesServices";

/**
 * Componente Aspirantes2
 * 
 * Se encarga de mostrar la vista de aspirantes en la interfaz de usuario gestionando las peticiones 
 * asíncronas y el estado de los datos mediante la librería **TanStack Query** (anteriormente React Query).
 * 
 * -----------------------------------------------------------------------------------------
 * ¿QUÉ PAPEL JUEGA EL LOADER aspirantesLoader.js EN ESTE COMPONENTE?
 * -----------------------------------------------------------------------------------------
 * **El archivo `aspirantesLoader.js` es totalmente inservible e innecesario para Aspirantes2.**
 * 
 * Motivos técnicos:
 * 1. **Independencia de Ciclo de Vida:** Mientras que el componente `Aspirantes` tradicional depende de React 
 *    Router DOM y de su función `loader` externa (`aspirantesLoader`) para precargar los datos antes de montar la vista, 
 *    `Aspirantes2` delega toda esa responsabilidad directamente en el hook `useQuery` de TanStack Query.
 * 2. **Gestión Autónoma en el Componente:** `useQuery` se ejecuta directamente dentro del ciclo de vida del 
 *    componente en el cliente, encargándose por sí mismo de invocar la función del servicio (`queryFn: fetchAspirantes`), 
 *    manejar el caché en memoria, reintentos automáticos, estados de carga (`isLoading`), detección de errores (`isError`) 
 *    y actualización en segundo plano.
 * 3. Por lo tanto, `aspirantesLoader.js` sólo tiene utilidad si se usa React Router DOM nativo, pero al utilizar 
 *    TanStack Query, la función del servicio (`fetchAspirantes`) se llama directamente desde el componente, 
 *    haciendo redundante el loader de React Router.
 * 
 * -----------------------------------------------------------------------------------------
 * ¿CUÁL ES EL PAPEL DE TANSTACK QUERY EN ESTE COMPONENTE?
 * -----------------------------------------------------------------------------------------
 * TanStack Query actúa como un **gestor inteligente de estado servidor (Server State Manager)**.
 * En el desarrollo tradicional con React, para obtener datos de una API dentro de un componente se suele 
 * utilizar un `useEffect` combinado con `useState`, lo cual requiere escribir manualmente lógica repetitiva para:
 *   - Controlar cuándo está cargando (`loading`).
 *   - Capturar y guardar errores (`error`).
 *   - Almacenar los datos (`data`).
 *   - Evitar llamadas duplicadas si el usuario cambia de pestaña y regresa.
 * 
 * **El rol de TanStack Query en `Aspirantes2` elimina toda esa complejidad manual proporcionando:**
 * 1. **Automatización de peticiones:** A través de `useQuery`, la librería se encarga de disparar la función 
 *    `fetchAspirantes` (definida en `queryFn`) en el preciso instante en que el componente se monta.
 * 2. **Sistema de Caché Inteligente (`queryKey: ["aspirantes"]`):** Almacena en memoria el resultado obtenido. 
 *    Si el usuario navega a otra sección y vuelve a la vista de aspirantes, TanStack Query **no vuelve a hacer 
 *    la petición a la API**, sino que muestra los datos guardados en caché instantáneamente, ahorrando ancho de banda.
 * 3. **Gestión Declarativa de Estados:** Extrae y expone de forma limpia variables de estado listas para usarse:
 *    - `data: aspirantes`: Contiene el arreglo de datos una vez resuelta la petición.
 *    - `isLoading: loading`: Un booleano automático que indica si la petición inicial está en curso.
 *    - `isError` y `error`: Detectan automáticamente si ocurrió un fallo de red o excepción en el servicio.
 * 4. **Resiliencia (Reintentos automáticos):** Si la petición falla por un problema temporal de red, TanStack Query 
 *    reintenta automáticamente conectar con el servidor en segundo plano antes de marcar un error definitivo.
 * 
 * @component
 * @returns {JSX.Element} Sección HTML que contiene el listado de aspirantes en tarjetas o mensajes de estado.
 */
function Aspirantes2() {
    const { data: aspirantes, isLoading: loading, isError, error} = useQuery({
        queryKey: ["aspirantes"],
        queryFn: fetchAspirantes
    })

    if (loading) {
        return <p>Cargando aspirantes...</p>;
    }
    if (isError) {
        return <p>Ooops! Existe un error {error}</p>;
    }
    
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
export default Aspirantes2;