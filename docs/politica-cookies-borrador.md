# Política de cookies y almacenamiento local — OfficeAI

**Borrador interno. Pendiente de comprobación en navegador y revisión antes del lanzamiento.**

OfficeAI utiliza tecnologías de almacenamiento del navegador para funciones técnicas del servicio.

| Tecnología | Finalidad | Duración |
|---|---|---|
| Almacenamiento de sesión de Supabase Auth | Mantener y renovar la sesión autenticada | Pendiente de verificar configuración efectiva y comportamiento al cerrar sesión |
| localStorage del módulo WhatsApp | Conservar identificadores de intentos de envío y evitar duplicados | Se elimina al confirmar el envío; verificar conservación de intentos fallidos |

## Alcance de la revisión
Revisión estática de index, admin, clientes, recepcion-cliente, officeai-whatsapp-v3, assistant-connected, presupuestos, contratos, finanzas, facturacion, contactos, requests, tarifas, usuarios, incorporacion y recepcion-bandeja (archivos HTML). No se identificaron escrituras explícitas de document.cookie ni etiquetas de Google Analytics en estos archivos. Esto no demuestra ausencia de cookies de proveedores, CDN o bibliotecas importadas.

## Control del usuario
El usuario puede cerrar sesión y gestionar el almacenamiento desde su navegador. Eliminar almacenamiento técnico puede afectar al acceso y a la prevención de envíos duplicados.

## Antes de publicar
Identificar titular y contacto definitivos; inspeccionar cookies, almacenamiento y solicitudes de red en navegador antes y después de autenticarse; verificar proveedores, claves, duración y finalidades. Evaluar la excepción de consentimiento únicamente para tecnologías estrictamente necesarias conforme al artículo 22.2 LSSI. Si se incorporan tecnologías no necesarias, bloquearlas hasta obtener consentimiento válido y permitir rechazo y retirada. No afirmar que no se requiere consentimiento hasta completar el inventario.
