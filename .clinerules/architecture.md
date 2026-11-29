# Arquitectura del Entorno (architecture.md)

## Objetivo
Este documento define la topología física del entorno para evitar que el agente intente acceder a rutas inexistentes o incorrectas.

## Runtime y Entorno
* **Entorno:** macOS Tahoe
* **Bundler / Servidor:** Vite
* **Runtime de JavaScript:** Node.js (ESM)

## Distribución de Servicios
1. **React 19 Dashboard SPA:** `/Users/duran/Projects/www/react/dashboard`

## Visibilidad del Sistema de Archivos
* La IA tiene acceso directo al sistema de archivos del host en la ruta: `/Users/duran/Projects/www/react/dashboard/`.
* **Estructura clave:**
    * `src/components/`: Componentes de interfaz de usuario organizados por vistas y tarjetas.
    * `src/loaders/`: Funciones de carga de datos para React Router (`createBrowserRouter`).
    * `src/services/`: Módulos de conexión con APIs externas o servicios de datos.

