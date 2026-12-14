# OfficeAI — borrador interno para aprobación

NO PUBLICAR. No constituye asesoramiento jurídico. Pendiente de revisión profesional y aprobación del titular.

## Aviso legal
Titular: persona física [nombre legal completo pendiente], NIF [pendiente], domicilio [pendiente]. OfficeAI es su nombre comercial, no una sociedad, contacto officeai.gestion@gmail.com. Completar datos registrales si proceden. OfficeAI presta servicios de automatización empresarial sujetos al presupuesto y contrato aceptados.

## Condiciones B2B
El presupuesto informa del alcance, alta, cuota mensual e impuestos; su aceptación por sí sola no inicia la contratación. La contratación se formaliza simultáneamente al pago inicial, previa aceptación expresa de las condiciones. El alta se cobra íntegramente y la primera mensualidad se prorratea por días naturales desde la fecha de contratación y cobro hasta fin de mes, ambos incluidos. La activación técnica posterior no altera el importe. Las siguientes mensualidades se cobran por meses naturales completos, previa autorización expresa del medio de pago. La solicitud de baja se registra con preaviso de al menos 30 días y surte efecto el primer día del segundo mes natural posterior al de la solicitud, conforme al calendario actualmente implementado. El mes de solicitud y el siguiente se mantienen íntegros, sin prorrateo por baja. Ejemplo: solicitud el 3 de diciembre, baja efectiva el 1 de febrero. Esta condición debe comunicarse expresamente antes de contratar y queda sujeta a revisión jurídica. No se prevén devoluciones por periodos correctamente prestados, sin perjuicio de derechos imperativos, incumplimientos o cobros indebidos. Una pausa comercial podrá durar como máximo un mes; cualquier nueva oferta requiere aceptación. No se aplica automáticamente una subida de precio. Verificar jurídicamente el calendario de baja antes de publicar.

## Privacidad
Responsable: titular persona física que opera bajo el nombre comercial OfficeAI [nombre legal, NIF y domicilio pendientes]. Finalidades: gestionar consultas, presupuestos, contratos, prestación, soporte, facturación y seguridad. Bases jurídicas según finalidad: medidas precontractuales solicitadas, ejecución contractual, obligaciones legales e interés legítimo documentado; consentimiento cuando corresponda. No usar datos para publicidad sin base válida. Informar de destinatarios, proveedores efectivos, transferencias internacionales y garantías antes de publicar. Conservar durante el tiempo necesario y los plazos legales aplicables; concretar calendario. Derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad cuando procedan; contacto officeai.gestion@gmail.com y reclamación ante AEPD. No adoptar decisiones comerciales vinculantes exclusivamente automatizadas.

## Inventario preliminar de proveedores (uso interno)
| Proveedor | Función | Comprobación pendiente |
|---|---|---|
| Supabase | Base de datos, autenticación y funciones | Región del proyecto comprobada: eu-west-1; DPA oficial integra las condiciones de servicio (https://supabase.com/legal/customer-resources/data-processing-addendum); confirmar cuenta, versión aplicable, retención y subencargados |
| Cloudflare Pages | Alojamiento web actual | Publicación confirmada por titular; pendiente verificar DPA aplicable, subencargados, transferencias, registros y límites comerciales del plan. |
| Netlify | Alojamiento de respaldo | Despliegues pausados por límite gratuito; verificar tratamiento de registros y condiciones de conservación. |
| GitHub | Repositorio y alojamiento histórico de pruebas | Repositorio público, rama main; GitHub Pages registra IP de visitantes por seguridad según documentación oficial. Verificar condiciones de tratamiento y conservación. GitHub Pages prohíbe alojamiento gratuito para explotar negocios en línea o SaaS comercial; mantener solo pruebas de prelanzamiento y migrar alojamiento antes de apertura (https://docs.github.com/es/site-policy/github-terms/github-terms-for-additional-products-and-features) |
| Gmail (Google) | Correo de contacto | Google indica que Gmail de consumo no dispone de DPA; verificar modalidad de cuenta y rol antes de tratar datos por cuenta de clientes (https://support.google.com/policies/answer/9581826). No contratar planes de pago sin autorización. |
| Vercel | Infraestructura de despliegue cuando corresponda | Proyectos activos, región y registros |
| Meta | Integración WhatsApp cuando se habilite | Roles de tratamiento, destinatarios y transferencias |
| Stripe | Integración de pagos en pruebas; sin cobros reales | Condiciones y roles antes de producción |

No afirmar que todos los proveedores procesan datos de producción: verificar configuración y flujos efectivos. No introducir datos personales reales en repositorios, demos o pruebas. Para consultas de clientes propios, el titular actúa como responsable; para datos gestionados por instrucciones de negocios clientes, delimitar el papel de encargado mediante contrato. Documentar accesos, plazos de conservación, eliminación y gestión de incidentes antes de abrir recepción pública.

## Encargo de tratamiento
Antes de tratar datos por cuenta de clientes, formalizar acuerdo conforme al artículo 28 RGPD: objeto, duración, finalidad, categorías, instrucciones, confidencialidad, seguridad, subencargados, asistencia en derechos e incidentes, devolución o supresión y auditoría. Inventariar proveedores y transferencias reales.

## Demo y cookies
La demo no confirma citas ni contratos. Evitar datos reales o sensibles en pruebas. Informar del uso de asistentes automatizados y revisión humana. Inventariar cookies y almacenamiento local; solicitar consentimiento previo para tecnologías no necesarias cuando proceda.

## Alojamiento comercial — preparación 4 diciembre 2026
Alternativa inicial: Netlify Free permite expresamente proyectos comerciales dentro de sus límites (https://www.netlify.com/solutions/web-applications/). Conservar repositorio y Supabase; seleccionar URL definitiva y verificar límites sin facturación automática, revisar rutas absolutas, redirecciones Auth, orígenes CORS y webhooks de OfficeAI exclusivamente. Verificar despliegue y documentación legal antes de apertura. No cambiar producción ni activar gastos sin autorización. No trasladar DartVision One.

## Aprobación previa al lanzamiento
- [x] Figura jurídica elegida: persona física, nombre comercial OfficeAI.
- [x] Ficha de emisor completa verificada en Supabase (España). Los valores no se copian al repositorio público.
- [x] Titular autorizó publicar la identificación fiscal guardada; implementada mediante función independiente de solo lectura y página de aviso legal. No se han almacenado valores fiscales en GitHub. Visualización publicada en Cloudflare confirmada por titular; revisar formato y domicilio completo en privado.
- [x] Condiciones de baja, renovación y pausa documentadas conforme al calendario implementado.
- [ ] Validación jurídica del preaviso y calendario de baja.
- [ ] IVA, facturación y tratamiento de devoluciones conforme a ley.
- [ ] Inventario de proveedores, transferencias, conservación y cookies.
- [ ] Acuerdo de encargo y revisión jurídica.
- [ ] Aprobación del contenido definitivo para captación y autorización separada para apertura y cobros reales. La autorización de identificación legal no autoriza la captación.

## Alcance operativo previo a apertura — 14 diciembre 2026
Gestión interna supervisada disponible; recepción pública y cobros reales cerrados. No tratar datos de terceros por cuenta de clientes hasta formalizar el encargo y comprobar garantías. No utilizar Gmail de consumo como canal de tratamiento por cuenta de clientes sin resolver su adecuación. Stripe y WhatsApp permanecen fuera del lanzamiento inicial si no se validan sus condiciones. La revisión de proveedores es pendiente, no una certificación de cumplimiento.

## Revisión documental de proveedores — 14 diciembre 2026
- Supabase: https://supabase.com/legal/customer-resources/data-processing-addendum — DPA integrado en condiciones, roles de encargado/subencargado, cláusulas tipo UE; base y copias en región seleccionada, otros registros pueden tratarse fuera. Revisar lista https://supabase.com/legal/customer-resources/subprocessor-list y condiciones de cuenta. Eliminación tras cierre de proyecto/cuenta en 30 días con excepciones de registros y obligaciones legales.
- Cloudflare: https://www.cloudflare.com/cloudflare-customer-dpa/ — versión 6.4, 3 abril 2026; contempla acuerdo self-serve, seguridad, subencargados, devolución/supresión y transferencias. Lista https://www.cloudflare.com/gdpr/subprocessors/. Confirmar aceptación y alcance efectivo de Pages Free, registros y transferencias.
- No se ha aceptado ningún contrato en nombre del titular ni certificado cumplimiento. Pendiente inventario efectivo, evaluación de transferencias y conservación, aprobación profesional y autorización de apertura. Mantener datos sensibles fuera del servicio inicial.
