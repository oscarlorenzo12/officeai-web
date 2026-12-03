# OfficeAI — cierre de beta privada (3 diciembre 2026)

## Pruebas superadas
- Flujo solicitud, presupuesto, aceptación, contrato y confirmación manual de pago.
- Prorrateo por fecha de cobro, independiente de activación técnica; generación masiva comprobada: diciembre 51,10 EUR, enero 99 EUR, sin duplicados. Script docs/sql/payment-date-billing.sql verificado mediante rollback.
- Borradores de alta y mensualidad; conversión vinculada comprobada en SQL reversible.
- Aislamiento entre organizaciones y restricciones de facturas comprobados en SQL.
- Recepción pública: cero servicios habilitados en la última consulta.

## Pendiente de beta privada
- Verificar despliegue publicado de las correcciones de contratos.
- Probar recuperación de contraseña con cuenta de prueba autorizada.
- Probar conversión de borrador desde interfaz con servicio vinculado.
- Confirmar configuración efectiva de captación pública y pagos; no activar cobros reales.

## Antes de comercializar
- Titular persona física: completar datos fiscales en privado y regularizar actividad.
- Revisar y aprobar docs/legal-review-draft.md; validar proveedores, privacidad y condiciones de baja.
- Autorizar explícitamente apertura de recepción pública y cualquier cobro real.
- Stripe producción no es requisito para beta con pagos manuales.

No repetir pruebas superadas salvo cambios relevantes o regresiones. No introducir funcionalidades nuevas ni gastos. No modificar DartVision One. Esta lista no certifica que la beta esté publicada ni lista para comercializar.
