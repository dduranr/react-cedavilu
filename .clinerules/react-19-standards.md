# Estándares de Código React 19 / JavaScript

## Objetivo
Definir las normas de desarrollo para asegurar la consistencia, rendimiento y estabilidad del sistema frontend.

## Documentación y Referencias
* Ante dudas sobre infraestructura y código de React 19, consultar siempre: https://react.dev/reference/react
* Referencia de React Router DOM: https://reactrouter.com/home

## Estándares de Codificación
* **Idioma:**
    * **Código:** Nombres de variables, funciones, componentes y clases deben estar en inglés (ej. `fetchAspirantes`, `AspirantesCard`).
    * **Comentarios y JSDoc:** Deben redactarse siempre en español.
* **JSDoc:**
    * Obligatorios en cada nueva función, servicio, loader o componente complejo.
    * Incluir descripción del propósito, parámetros (Args) y retorno (Returns).

## Seguridad Frontend
* **XSS:** Evitar el uso de `dangerouslySetInnerHTML` a menos que sea estrictamente necesario y el contenido esté debidamente saneado.
* **Variables de Entorno:** Utilizar exclusivamente el prefijo `VITE_` para variables accesibles en el cliente (`import.meta.env.VITE_...`). No exponer credenciales sensibles de base de datos o secretos en el código frontend.
* **Manejo de Errores en Red:** Toda llamada asíncrona (`fetch` o servicios) debe envolverse en bloques `try...catch` robustos con retroalimentación clara para el usuario (estados de error, reintentos o mensajes limpios en consola).

