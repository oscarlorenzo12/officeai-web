# Inventario preliminar de proveedores — OfficeAI

Revisión estática de ventas.html, admin.html, recepcion-cliente.html, officeai-whatsapp-v3.html, assistant-connected.html y clientes.html.

| Proveedor | Función observada | Evidencia | Pendiente |
|---|---|---|---|
| GitHub Pages | Alojamiento web | Referencias a oscarlorenzo12.github.io | Condiciones, registros de acceso, ubicación y papel jurídico |
| Supabase | Autenticación, API y almacenamiento de aplicación | Dominio supabase.co y cliente JS | Región efectiva, DPA, subencargados, retención y copias |
| esm.sh | Distribución de biblioteca JS | Importación desde esm.sh | Datos de conexión, condiciones, ubicación y alternativa local |
| Meta WhatsApp | Integración de mensajería | Módulo WhatsApp; proveedor conocido del proyecto, no verificado directamente en backend en esta revisión | Cuenta definitiva, DPA, datos, transferencias y conservación |

No se ha verificado proveedor de IA efectivo en backend. No afirmar que existe o no existe tratamiento externo de IA hasta inspeccionar las funciones correspondientes. No se han comprobado contratos de proveedores ni mecanismos de transferencias internacionales. Clasificar cada proveedor según tratamiento real; no todos son necesariamente subencargados.

Antes de lanzar: confirmar inventario completo, región, categorías de datos, finalidad, roles, contratos, subencargados, transferencias y plazos de conservación. Incorporar resultados al anexo del acuerdo de tratamiento. No activar integraciones ni contratar servicios por esta revisión.

## Verificación del backend — 30/11/2026
Proyecto OfficeAI activo y saludable, región eu-west-1, PostgreSQL 17, 14 funciones Edge activas. La región no acredita residencia exclusiva de todos los tratamientos.
- officeai-assistant-ai contiene una llamada fetch a api.openai.com: incluir OpenAI como proveedor potencial y verificar activación, contrato, datos y transferencias antes de uso comercial. No se ha invocado.
- officeai-whatsapp-send contiene una llamada fetch a graph.facebook.com: confirma integración Meta en código desplegado. No se ha enviado mensaje.
- officeai-assistant-free, officeai-job-worker y officeai-reception-public no presentan llamadas fetch explícitas en el código inspeccionado. Esto no excluye llamadas mediante SDK o RPC.
Pendientes: contratos de proveedores, retención, copias, ubicación efectiva de servicios externos y configuración de credenciales. No se han leído valores de secretos ni modificado el backend.
