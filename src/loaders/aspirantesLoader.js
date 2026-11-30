import { fetchAspirantes } from "../services/aspirantesServices";

/**
 * Función Loader: aspirantesLoader
 * 
 * -----------------------------------------------------------------------------------------
 * ¿QUÉ ES UN LOADER EN REACT ROUTER DOM?
 * -----------------------------------------------------------------------------------------
 * Un `loader` es una función asíncrona asociada a una ruta específica dentro de la configuración 
 * del enrutador de React Router DOM (`createBrowserRouter`). Su función principal es **cargar los 
 * datos necesarios para una página ANTES de que el componente de esa ruta comience a renderizarse**. 
 * Esto evita el patrón tradicional de hacer peticiones dentro de `useEffect` (que provoca estados 
 * de carga tardíos y múltiples re-renderizados).
 * 
 * -----------------------------------------------------------------------------------------
 * ¿PARA QUÉ SIRVE EN ESTE CASO ESPECÍFICO?
 * -----------------------------------------------------------------------------------------
 * En este proyecto en particular, `aspirantesLoader` sirve como un puente desacoplado entre el 
 * servicio de red y la interfaz de usuario:
 * 1. **Precarga de datos:** Intercepta la navegación hacia la ruta `/aspirantes` y ejecuta la función 
 *    `fetchAspirantes()` para obtener la información desde la API externa antes de montar `<Aspirantes/>`.
 * 2. **Blindaje y seguridad de datos:** Valida que el resultado devuelto sea estrictamente un arreglo 
 *    válido (`Array.isArray`). Si la API falla o devuelve datos corruptos, previene errores críticos 
 *    en la interfaz retornando un arreglo vacío `[]`.
 * 3. **Consumo simplificado:** Permite que el componente visual `<Aspirantes/>` obtenga los datos 
 *    listos para usar de manera síncrona e instantánea mediante el hook `useLoaderData()`, manteniendo 
 *    el componente libre de lógica asíncrona compleja.
 * 
 * @async
 * @function aspirantesLoader
 * @returns {Promise<Object[]>} Promesa que resuelve a un arreglo con la lista de aspirantes normalizada o un arreglo vacío de respaldo.
 */
export const aspirantesLoader = async () =>{
    const aspirantes = await fetchAspirantes();
    if(!Array.isArray(aspirantes)){
        return [];
    }
    return aspirantes;
}