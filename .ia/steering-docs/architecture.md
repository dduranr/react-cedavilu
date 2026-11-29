# Arquitectura del Entorno (architecture.md)

## Objetivo
Este documento define la topología física y arquitectura de la aplicación frontend para guiar el desarrollo con React 19 y Vite.

## Runtime y Entorno
* **Entorno:** macOS Tahoe
* **Runtime:** Node.js (ES Modules)
* **Bundler:** Vite
* **Librerías principales:** React 19, React DOM 19, React Router DOM v7

## Distribución de Servicios y Archivos
1. **Proyecto React:** `/Users/duran/Projects/www/react/dashboard`
   * `src/main.jsx`: Punto de montaje raíz con `StrictMode`.
   * `src/App.jsx` y `src/components/Menu.jsx`: Enrutador principal (`createBrowserRouter` / `RouterProvider`) y diseño base (`Layout` con `Outlet`).
   * `src/loaders/`: Loaders asíncronos para carga de datos por ruta.
   * `src/services/`: Capa de servicios para comunicación HTTP con APIs externas (ej. RandomUser API).

## Visibilidad del Sistema de Archivos
* La IA tiene acceso directo al sistema de archivos del host exclusivamente en la ruta: `/Users/duran/Projects/www/react/dashboard/`.

