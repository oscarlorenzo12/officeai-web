# OfficeAI — traslado de alojamiento
Preparación sin apertura comercial ni cambios en Supabase.
- Importar exclusivamente oscarlorenzo12/officeai-web, rama main, en una cuenta Netlify Free. No activar planes de pago ni recargas.
- netlify.toml configura el build estático: node scripts/build-netlify.mjs, directorio dist. Se conservan las páginas HTML de la raíz, se excluyen documentación, SQL y código de funciones del directorio publicado. Las URLs absolutas de OfficeAI bajo GitHub Pages se adaptan al origen de producción de Netlify únicamente en la copia de publicación. No se modifica la versión de GitHub Pages.
- URL asignada por el titular: https://officeai-web.netlify.app/. La visualización HTTP aún no se ha podido comprobar desde este entorno. No abrir la captación pública.
- Con la URL real, revisar Auth Site URL y allowlist de redirección de recuperación, CORS/origin de funciones desplegadas (incluida identificación legal, captación y recepción), enlaces de demos, checkout de prueba y configuración de proveedores. Mantener el sitio anterior como respaldo temporal de prelanzamiento hasta validar el nuevo.
- Validar acceso, recuperación, facturación, demo, aviso legal y política de privacidad desde el nuevo origen. Actualizar identificación del alojamiento y condiciones de privacidad antes de abrir solicitudes.
- Netlify Free permite uso comercial dentro del límite de créditos; el sitio puede quedar pausado si se agotan. Referencias: https://www.netlify.com/solutions/web-applications/ y https://docs.netlify.com/start/quickstarts/deploy-from-repository/
- No se autoriza modificar DartVision One, activar cobros reales o contratar planes de pago.

## Avance de configuración
- officeai-lead-intake: versión 10 activa, código verificado; permite CORS de los dos orígenes exactos (GitHub Pages y Netlify), mantiene el interruptor de cierre. No se ha comprobado HTTP desde el nuevo origen.
- Pendiente: identificación legal (actualización bloqueada), Auth Site URL y allowlist de recuperación, otras funciones según flujo. No modificar la ficha fiscal ni exponer datos adicionales.

## Estado de traslado — 4 diciembre 2026
1. Legal: corregida referencia errónea a GitHub Pages en la copia Netlify de privacidad mediante build (commit d69bf3f4494604ec7a06547ec2895348edc3b793, lectura posterior verificada). Sustitución textual comprobada sobre el HTML fuente; no equivale a compilación completa ni despliegue. La copia GitHub Pages conserva su texto. La identificación usa proxy del build anterior; pendiente verificar visualización y respuesta sin registrar valores fiscales. Revisar DPA de Netlify, subencargados, transferencias, retención y condiciones aplicables a la cuenta antes de apertura.
2. Auth: pendiente comprobar Site URL y allowlist de recuperación del nuevo dominio en consola; no enviar correo ni cambiar contraseña del titular sin necesidad.
3. Despliegue: pendiente confirmar build y publicación de los commits, enlaces y acceso desde Netlify, y reconciliar fuentes de funciones con versiones desplegadas. No hay evidencia HTTP nueva en esta ejecución. Mantener respaldo anterior.
4. Captación y pagos manuales: conservar cierre; pruebas de beta previa documentadas en release-gates-2026-12-03.md. Pendiente comprobar cierre desde Netlify y aprobación legal y comercial. No activar cobros ni captación.
Intervenciones del titular si no se obtiene acceso de gestión: confirmar configuración Auth y despliegue en sus consolas, comprobar aviso legal y acceso desde navegador sin compartir datos fiscales, revisar garantías de alojamiento y aprobar textos definitivos; regularizar actividad y autorizar apertura por separado. Stripe producción fuera de alcance.

## Evidencias consolidadas — 5 diciembre 2026
- HEAD de referencia: 17de95dbf8a4ca515852f6194e6ef35c90de7579. La consulta de estados CI de ese commit devuelve una lista vacía: no acredita publicación en Netlify. netlify.toml declara Node 22, comando node scripts/build-netlify.mjs y salida dist; lectura del script confirma proxy legal y sustitución del alojamiento en privacidad. No equivale a ejecución del build.
- Ejecuciones anteriores: 17 funciones activas en Supabase; cero servicios de recepción pública y cero con reservas habilitadas. Estos datos no acreditan equivalencia de fuentes ni cierre HTTP de captación desde Netlify.
- Cierre técnico pendiente: (1) comprobar aviso legal y privacidad publicados sin registrar datos fiscales; (2) verificar Site URL y allowlist Auth y flujo de recuperación sin correo innecesario; (3) obtener evidencia del deploy y reconciliar fuentes antes de cualquier redeploy; (4) comprobar respuesta de cierre de captación desde Netlify y mantener pagos manuales sin cobros reales. No repetir beta privada.
- Intervención imprescindible si no hay acceso delegado: titular aporta evidencia del deploy publicado y configuración Auth (sin secretos), y verifica visualización legal y recuperación si no pueden comprobarse remotamente. Antes de apertura: revisar DPA, transferencias, subencargados, retención y textos legales, regularización fiscal y autorización expresa separada. No se requiere Stripe producción para cierre técnico manual.

## Evidencias adicionales — 6 diciembre 2026
- HEAD revisado: fa1d1771402de08f0af2a3dd5641e7655c8462bf. Titular confirmó acceso administrativo y menú móvil en Netlify; no acredita publicación del último commit, que separa los paneles de detalle del resumen. Pendiente comprobar navegación de ese commit.
- Auth: lectura de admin.html y clientes.html confirma redirectTo de recuperación con ?recovery=1; el build sustituye la base antigua por URL de Netlify y también la salida posterior al cambio de contraseña en admin.html. No se requiere modificar las fuentes para este punto. Pendiente verificar Site URL y allowlist en consola, conservando respaldo; no se ha enviado correo.
- Legal: sin nueva evidencia de visualización publicada. Mantener garantías pendientes descritas arriba.
- Captación: conservar cierre y pagos manuales; sin nueva prueba HTTP ni autorización de apertura. Reconciliación de fuentes de funciones pendiente; no copiar identificadores internos ni secretos al repositorio público.
- Intervención necesaria si no hay acceso delegado: evidencia de configuración Auth y deploy Netlify, comprobación visual del aviso legal sin compartir datos fiscales, y revisión legal previa a apertura. No confundir acceso confirmado con validación integral del despliegue.
