# Gestión de Base de Datos (database.md)

## Objetivo
Configuración y reglas de seguridad para la interacción opcional con la base de datos PostgreSQL vía MCP (para auditoría, pruebas o servicios de backend complementarios).

## Credenciales
* **db_user:** postgres18
* **db_name:** react_test_1

## Reglas de Interacción
* **Seguridad:** No ejecutar cambios masivos (`UPDATE`, `DELETE`) sin antes haber realizado una consulta de validación (`SELECT` sobre los registros afectados).
* **MCP:** Se utiliza el MCP `postgresql-18-shared` para ejecutar consultas SQL necesarias para auditoría, debugging o integración si el proyecto lo requiere.

