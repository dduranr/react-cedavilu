const API_URL = "https://randomuser.me/api/?results=12&nat=es";
// const API_URL = "https://randomuser.me/api/1.4/?format=json&nat=es,us&page=1&results=9&seed=abc";

/**
 * Estructura de datos normalizada para un aspirante devuelto por el servicio.
 * @typedef {Object} AspiranteDTO
 * @property {string} id - UUID único del usuario proporcionado por la API.
 * @property {string} nombre - Primer nombre del aspirante.
 * @property {string} apellido - Apellido del aspirante.
 * @property {string} foto - URL de la fotografía de perfil en alta resolución.
 * @property {string} email - Correo electrónico del aspirante.
 */

/**
 * Servicio: fetchAspirantes
 * 
 * Realiza una petición asíncrona (`fetch`) a la API externa de RandomUser para obtener
 * un listado de aspirantes. Procesa la respuesta JSON cruda (raw data) y la mapea a un objeto
 * estructurado y limpio listo para ser consumido por la aplicación.
 * 
 * Manejo de errores:
 * - Valida si la respuesta HTTP es exitosa (`response.ok`). En caso contrario, lanza un Error.
 * - Envuelve la operación en un bloque `try...catch` robusto para capturar fallos de red o parseo,
 *   registrándolos en consola y propagándolos para que el loader o la UI puedan manejarlos.
 * 
 * @async
 * @function fetchAspirantes
 * @returns {Promise<AspiranteDTO[]>} Promesa que resuelve a un arreglo de objetos de aspirantes normalizados.
 * @throws {Error} Lanza un error si la solicitud HTTP falla o si hay problemas de conectividad.
 */
export const fetchAspirantes = async () =>{
    try {
        const response = await fetch(API_URL);
        if(!response.ok){
            throw new Error('Error al obtener los aspirantes');
        }
        const data = await response.json();
        
        return data.results.map((user)=>({
            id : user.login.uuid,
            nombre : user.name.first,
            apellido : user.name.last,
            foto: user.picture.large,
            email: user.email
        }))
    } catch (error) {
        console.error('Ufff ha ocurrido un error:', error);
        throw error;
    }
}
