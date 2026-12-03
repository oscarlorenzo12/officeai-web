# OfficeAI — cierre de beta privada (3 diciembre 2026)

## Pruebas superadas
- Conversión de borrador desde interfaz publicada con servicio de demostración vinculado: TEST-FINAL-001, 94 céntimos, IVA de prueba 21%, estado draft verificado en Supabase el 3 de diciembre. Eliminados y verificados los cuatro registros temporales, servicio de demostración conservado.
- Recuperación de contraseña en web publicada: correo, formulario, guardado y acceso confirmados por el titular el 3 de diciembre.
- Flujo solicitud, presupuesto, aceptación, contrato y confirmación manual de pago.
- Prorrateo por fecha de cobro, independiente de activación técnica; generación masiva comprobada: diciembre 51,10 EUR, enero 99 EUR, sin duplicados. Script docs/sql/payment-date-billing.sql verificado mediante rollback.
- Borradores de alta y mensualidad; conversión vinculada comprobada en SQL reversible.
- Aislamiento entre organizaciones y restricciones de facturas comprobados en SQL.
- Recepción pública: cero servicios habilitados en la última consulta.

## Cierre de beta privada — 4 de 4
- Contratos: verificación desde web publicada confirmada por captura del titular el 3 de diciembre: ambos textos corregidos presentes.
- Captación: prueba HTTP POST con cuerpo vacío desde el sitio publicado devolvió 503 y mensaje de captación cerrada, confirmado por captura del titular. Recepción pública: cero servicios habilitados. Función Stripe desplegada limitada a claves y sesiones de prueba, JWT requerido. No se ha ejecutado un pago real ni comprobado el estado de todos los ajustes de Stripe en producción; queda fuera del alcance de la beta manual.
- Recuperación de contraseña y conversión de borrador verificadas según evidencias anteriores.
- Sin pendientes en las cuatro comprobaciones acordadas para beta privada.

## Antes de comercializar
- Titular persona física: completar datos fiscales en privado y regularizar actividad.
- Revisar y aprobar docs/legal-review-draft.md; validar proveedores, privacidad y condiciones de baja.
- Autorizar explícitamente apertura de recepción pública y cualquier cobro real.
- Stripe producción no es requisito para beta con pagos manuales.

No repetir pruebas superadas salvo cambios relevantes o regresiones. No introducir funcionalidades nuevas ni gastos. No modificar DartVision One. Cierre de las cuatro comprobaciones de beta privada, no certificación integral de seguridad ni autorización de comercialización.
