/**
 * Componente Acceso
 * 
 * Barra lateral de búsqueda y acciones de usuario (agregar usuario, perfil, cerrar sesión).
 * 
 * @component
 * @returns {JSX.Element} Elemento aside con la barra de búsqueda y botones de control de usuario.
 */
function Acceso() {
    return(
        <>
            <aside className="search-wrap">
                <div className="search">
                    <label htmlFor="search">
                        <i className="bi bi-search" style={{fontSize: "1.5rem", color: "cornflowerblue"}}></i>
                        <input type="text" id="search" />
                    </label>
                </div>

                <div className="user-actions">
                    <button>
                        <a href="#"><i className="bi bi-person-add" style={{fontSize: "1.5rem", color: "cornflowerblue"}}></i></a>
                    </button>
                    <button>
                        <a href="#"><i className="bi bi-person"
                                style={{fontSize: "1.5rem", color: "cornflowerblue"}}></i></a>
                    </button>
                    <button>
                        <a href="#"><i className="bi bi-box-arrow-right"
                                style={{fontSize: "1.5rem", color: "cornflowerblue"}}></i></a>
                    </button>
                </div>
            </aside>
        </>
    )
}

export default Acceso;