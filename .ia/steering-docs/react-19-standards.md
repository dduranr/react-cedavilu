# Estándares de Código React 19 / JavaScript (react-19-standards.md)

## Objetivo
Definir las normas de desarrollo para asegurar la consistencia, rendimiento y mantenibilidad de la aplicación React 19.

## Documentación y Referencias
* Documentación oficial de React 19: https://react.dev/reference/react
* Documentación de React Router: https://reactrouter.com/

## Arquitectura de Módulos y Carpetas (`src/`)
* `components/`: Componentes funcionales reutilizables y vistas de la aplicación.
* `loaders/`: Funciones asíncronas encargadas de proveer datos a las rutas mediante React Router.
* `services/`: Módulos encargados de realizar peticiones HTTP (`fetch`) y lógica de negocio/comunicación con APIs.
* `assets/`: Imágenes, iconos y recursos estáticos.

## Estándares de Codificación
* **Estilo de Código:** ECMAScript moderno (ES2023+), funciones flecha, desestructuración y tipado estricto implícito por convención.
* **Convenciones de Nombres:**
    * **PascalCase:** Obligatorio para nombres de componentes y archivos de componentes (ej. `AspirantesCard.jsx`, `Menu.jsx`).
    * **camelCase:** Obligatorio para funciones, loaders, servicios, variables e instancias (ej. `fetchAspirantes`, `aspirantesLoader`).
    * **kebab-case / minúsculas:** Para hojas de estilo y recursos.
* **Idioma:**
    * **Código:** Nombres de variables, funciones, componentes y clases en **inglés**.
    * **Comentarios y JSDoc:** Deben redactarse siempre en **español**.
* **JSDoc:**
    * Obligatorios en cada nueva función, servicio o componente principal.
    * Incluir descripción del propósito, parámetros (`@param`) y retorno (`@returns`).

## Seguridad y Buenas Prácticas
* **Inmutabilidad:** Tratar el estado como inmutable. No mutar directamente el estado devuelto por `useState` o props.
* **Manejo de Errores:** Capturar siempre los errores en servicios asíncronos y proveer fallbacks limpios en UI.
* **Variables de Entorno:** Uso exclusivo de `import.meta.env.VITE_*` para configuración en cliente.
