# Flujos de Trabajo (workflows.md)

## Objetivo
Instrucciones operativas para el desarrollo, compilación y validación de cambios en la aplicación React 19.

## Arranque del Entorno
Ejecutar desde la raíz del proyecto (`/Users/duran/Projects/www/react/dashboard`):
1. `npm install` (para instalar dependencias iniciales si es necesario)
2. `npm run dev` (ejecuta el servidor de desarrollo con Vite)

## Verificación de Código y Calidad (QA)
* **Linter:** Ejecutar `npm run lint` (`oxlint`) antes de finalizar cambios significativos para asegurar la ausencia de errores o advertencias en el código.
* **Build de Producción:** Ejecutar `npm run build` para validar que la aplicación compila correctamente sin errores de empaquetado.

## Regla Operativa de Ejecución Autónoma
* **Autonomía en Comandos de Desarrollo:** El agente tiene autorización explícita para ejecutar comandos locales de Node (`npm run lint`, `npm run build`, etc.) de forma autónoma e independiente para verificar la integridad del código fuente.

