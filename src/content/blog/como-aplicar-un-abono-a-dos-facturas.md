---
title: "Cómo aplicar una transferencia a dos facturas sin duplicarla"
description: "Probá cómo repartir un pago entre dos facturas, verificar los saldos por documento y detectar un abono duplicado antes de enviar el estado de cuenta."
publishDate: "2026-12-08"
---

**Un depósito puede cubrir dos facturas, pero solo debe aparecer una vez como dinero recibido.** Antes de aplicarlo, confirmá que el movimiento ingresó, a qué cliente corresponde y cómo debe repartirse. Después revisá el saldo de cada factura, no solo el total del cliente.

## Ejemplo: una transferencia de ₡50.000

Un cliente tiene dos facturas pendientes, una de ₡110.000 y otra de ₡90.000. Confirmó que su transferencia de ₡50.000 corresponde a ₡30.000 para la primera y ₡20.000 para la segunda.

- **Factura A:** ₡110.000 menos ₡30.000 = **₡80.000** pendientes.
- **Factura B:** ₡90.000 menos ₡20.000 = **₡70.000** pendientes.
- **Total:** de ₡200.000 a **₡150.000**, con un solo ingreso de ₡50.000.

Si aplicás los ₡50.000 a la primera, el saldo total sigue dando ₡150.000, pero le cobrarías montos incorrectos por factura: ₡60.000 y ₡90.000. Si registrás el depósito dos veces, el saldo total cae erróneamente a ₡100.000.

## Qué revisar antes de enviarlo al cliente

1. **Confirmá el ingreso.** Revisá el movimiento en la cuenta receptora; una captura enviada por chat no confirma por sí sola que el dinero entró.
2. **Evitá duplicados.** Buscá la referencia del movimiento en esa cuenta y revisá fecha, monto y moneda. Si recibís otra captura del mismo ingreso, no creés otro pago. Dos depósitos del mismo importe pueden ser distintos si corresponden a dos movimientos confirmados.
3. **Separá ingreso de aplicación.** Conservá el vínculo entre la transferencia y los dos abonos. Verificá que la suma aplicada sea ₡50.000, y que los saldos queden en ₡80.000 y ₡70.000.
4. **No adivinés el reparto.** Si no hay instrucción o regla acordada para distribuirlo, marcá el movimiento como pendiente de aclaración en tu control interno antes de alterar saldos. No enviés un recordatorio con un monto sin verificar.

**Si sobra una parte del depósito:** imaginá que entraron ₡55.000, pero el cliente solo indicó cómo aplicar ₡50.000. El movimiento bancario sigue siendo uno por ₡55.000. Si el reparto de ₡50.000 está confirmado, los saldos de las facturas siguen en ₡80.000 y ₡70.000; los otros ₡5.000 quedan pendientes de aplicar según la instrucción del cliente y el procedimiento de tu negocio. No creés otro ingreso ni elijás una tercera factura sin confirmación.

**Al revisar el cierre, compará tres cifras por separado:** lo recibido (₡55.000), lo aplicado (₡50.000) y lo pendiente de aplicar (₡5.000). La suma de los saldos de las dos facturas sigue siendo ₡150.000. Si el estado de cuenta ya descuenta esos ₡5.000 como crédito a favor, el saldo neto del cliente sería ₡145.000, aunque las facturas todavía sumen ₡150.000. No vuelvas a restar los ₡5.000 del saldo neto. Si el reporte muestra solo las facturas, identificá los ₡5.000 por separado y confirmá cómo se aplicarán antes de comunicar el monto por cobrar.

Una vez confirmado el reparto, comprobá qué queda vencido o por vencer en el [reporte de antigüedad](/guias/reporte-antiguedad-cuentas-por-cobrar). El depósito no cambia por sí solo las fechas de vencimiento originales.

## Probalo en una demo

En Cobros Pro, **Pago agrupado** aplica el dinero a las facturas seleccionadas por orden de vencimiento: primero cubre la que vence antes y solo pasa a la siguiente si queda dinero. Con las dos facturas del ejemplo, la primera en ese orden absorbería los ₡50.000 completos. Si el cliente indicó ₡30.000 para una y ₡20.000 para la otra, no guardés un pago agrupado que no respete ese reparto.

[Coordiná una demo de Cobros Pro](/contact?producto=cobros-pro#coordinar-demo) y pedí ver cómo registrar el reparto acordado sin duplicar el ingreso y cómo conciliar cualquier monto pendiente de aplicar. Usá facturas ficticias: no hace falta compartir documentos de clientes ni datos bancarios reales. Más sobre [cómo ordenar las cuentas por cobrar](/soluciones/cuentas-por-cobrar).
