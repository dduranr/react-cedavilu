/**
 * @typedef {Object} Profesion
 * @property {number} id - Identificador único de la profesión.
 * @property {string} nombre - Nombre descriptivo de la profesión.
 */

/**
 * Componente que renderiza un listado de profesiones.
 *
 * @param {Object} props - Propiedades del componente.
 * @param {Profesion[]} props.listado - Arreglo de objetos con la información de cada profesión.
 * @returns {JSX.Element} Elemento JSX con el listado renderizado.
 */
function Profesiones({listado}) {

    return (
        <>
            <section className="content">
                <h2 className="mt-3">Profesiones</h2>
                <div className="list-group shadow-sm p-3 mb-5 rounded">
                    <h4 className="list-group-item list-group-item-action active text-center"
                        aria-current="true">
                        Listado de Profesiones
                    </h4>

                    {
                        listado.map((prof) => (
                            <button type="button" className="list-group-item list-group-item-action text-center" key={prof.id}>
                                { prof.nombre }
                            </button>
                        ))
                    }
                </div>
            </section>
        </>
    )
}

export default Profesiones;