import recursos_humanos from "../assets/img/banner.jpg"

/**
 * Componente Preventa
 * 
 * Muestra la información comercial de búsqueda y selección de talento humano
 * para empresas, incluyendo un banner ilustrativo.
 * 
 * @component
 * @returns {JSX.Element} Encabezado y sección descriptiva de preventa de servicios.
 */
function Preventa() {
    return (
        <>
            <header className="preventa">
                <h2>Búsqueda y selección</h2>
                <p className="text-center h5">Encontramos talento para tu empresa, en todos los cargos administrativos, profesionales y técnicos.</p>
                <div>
                    <img src={recursos_humanos} alt="Rcursos Humanos" />
                </div>
            </header>
        </>
    )
}

export default Preventa;