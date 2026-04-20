📝 Descripción del Proyecto
Este proyecto consiste en el desarrollo de una API REST para el control de finanzas personales, permitiendo el registro, consulta, actualización y eliminación de transacciones.

La aplicación fue construida bajo un enfoque de alto rendimiento y tipado fuerte, utilizando Hono como framework de servidor y TypeScript para garantizar la integridad de los datos en todo el ciclo de vida de la petición.

🛠️ Stack Tecnológico
Runtime: Node.js

Framework: Hono (ligero, rápido y compatible con múltiples entornos).

Lenguaje: TypeScript (definición de interfaces y tipos personalizados).

Testing de API: Bruno.

Gestión de Dependencias: npm.

⚙️ Características Técnicas
Tipado Estricto: Implementación de un tipo Transaction para manejar consistencia en montos y categorías (ingreso/gasto).

Arquitectura REST: Endpoints organizados siguiendo las convenciones de métodos HTTP (GET, POST, PUT, DELETE).

📑 Resumen de Endpoints
GET/transactions Listar todas las transacciones
GET/transactions/:id Obtener una transacción específica
POST/transactions Crear un nuevo registro
PUT/transactions/:id Actualizar datos de una transacción
DELETE/transactions/:id Eliminar un registro

Manejo de Estados: Respuestas estandarizadas con códigos de estado HTTP (200 OK, 201 Created, 404 Not Found).

CORS & JSON: Configurada para procesar y responder exclusivamente en formato JSON.

🤖 Uso de Inteligencia Artificial
En el desarrollo de este proyecto se utilizó asistencia de IA de forma estratégica, enfocada principalmente en el control de calidad y la documentación.

Herramientas utilizadas:
ChatGPT / Gemini: Utilizados para la detección de errores en el código (debugging) y para la redacción y estructuración profesional de este archivo README.

GitHub Copilot: Se utilizó de forma muy limitada y puntual durante la escritura de algunas funciones en VS Code.

Detalles de la asistencia:
Depuración: La IA fue consultada para validar la lógica de los controladores y corregir posibles errores de sintaxis en TypeScript.

Documentación: Se utilizó asistencia para organizar las especificaciones técnicas y asegurar que las instrucciones de instalación fuesen claras y profesionales.

Comprensión: Todo el código generado o sugerido fue revisado y comprendido íntegramente, asegurando que la lógica de negocio y el manejo de rutas de Hono sigan los requerimientos del proyecto.