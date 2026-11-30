/**
 * Objeto que representa a un aspirante individual.
 * @typedef {Object} Aspirante
 * @property {number|string} id - Identificador único del aspirante.
 * @property {string} nombre - Nombre del aspirante.
 * @property {string} apellido - Apellido del aspirante.
 * @property {string} foto - URL o ruta de la imagen de perfil del aspirante.
 * @property {string} email - Correo electrónico de contacto del aspirante.
 */

/**
 * Componente AspirantesCard
 * 
 * Tarjeta individual que muestra los datos personales y de contacto de un aspirante,
 * además de acciones rápidas (favorito, chat, correo).
 * 
 * @component
 * @param {Object} props - Propiedades del componente.
 * @param {Aspirante} props.aspirante - Objeto con la información del aspirante.
 * @returns {JSX.Element} Tarjeta HTML con la información del aspirante.
 */
function AspirantesCard({ aspirante }) {

    // La siguiente línea usa la sintaxis de desestructuración de objetos (Object Destructuring). Es un atajo de JavaScript para extraer varias propiedades de un objeto y convertirlas en variables independientes en una sola línea, evitando repetir aspirante (const nombre = aspirante.nombre).
    const {nombre, apellido, foto, email} = aspirante;

    return (
        <div className="person-box shadow p-3 mb-5 bg-body-tertiary rounded">
            <div className="box-avatar">
                <img src={foto} alt={`${nombre} ${apellido}`} />
            </div>
            <div className="box-bio">
                <h2 className="bio-name">{nombre} {apellido}</h2>
                <p className="bio-position">{email}</p>
            </div>
            <div className="box-actions">
                <button>
                    <i className="bi bi-star"></i>
                </button>
                <button>
                    <i className="bi bi-chat"></i>
                </button>
                <button>
                    <i className="bi bi-envelope"></i>
                </button>
            </div>
        </div>
    )
}
export default AspirantesCard;
