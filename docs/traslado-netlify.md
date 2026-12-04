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
