---
title: 'Cómo registrar un pago mixto en el POS sin duplicar la venta'
description: 'Probá una venta de ₡12.000 pagada con tarjeta y efectivo. Revisá qué debe mostrar el POS antes de confirmar y cómo detectar un reparto incorrecto.'
publishDate: '2026-12-03'
---

Cuando un cliente paga una parte en efectivo y otra con tarjeta, registrá **una sola venta** y separá dentro de ella cuánto entró por cada medio. Si el total es ₡12.000 y el cliente paga ₡5.000 por tarjeta, los ₡7.000 restantes corresponden a efectivo. No registres la compra dos veces para acomodar los dos cobros.

## Probá una venta antes de atender al primer cliente

Usá una caja de prueba y un producto ficticio, sin procesar dinero ni enviar comprobantes fiscales. Simulá el cobro con los montos de la tabla. En una venta real, compará el total con lo que efectivamente cobraste por cada medio antes de confirmar.

| Qué revisar | Resultado esperado |
| --- | ---: |
| Total de la venta | ₡12.000 |
| Pago de prueba con tarjeta | ₡5.000 |
| Efectivo recibido | ₡7.000 |
| Pendiente de cobrar | ₡0 |

Al confirmar, buscá **un solo número de venta** y revisá el detalle del pago. Si vendiste una unidad, el inventario debe bajar una sola vez; no una vez por medio. En el reporte del turno deben verse ₡7.000 en efectivo y ₡5.000 en tarjeta. Para comparar esos montos al final del turno, seguí la [guía de cierre de caja de minisúper](/blog/como-cuadrar-caja-minisuper).

**El total puede cuadrar aunque los medios estén al revés.** Si anotás ₡5.000 en efectivo y ₡7.000 con tarjeta, la venta sigue sumando ₡12.000. En este ejemplo, hay ₡2.000 más en la gaveta y ₡2.000 menos en el datáfono de lo que indica el POS. Compará ambos registros antes de corregir, anular o volver a cobrar.

## Si un cobro no se confirma, no cierres la venta como pagada

Si ya recibiste ₡7.000 en efectivo y el datáfono no confirma el cargo de ₡5.000, no des la venta por pagada ni cobrés esos ₡5.000 por otro medio mientras el resultado siga sin aclararse. Consultá el estado de la transacción con el proveedor del datáfono. Si el cargo se aprobó, no lo repitás: son ₡7.000 en efectivo y ₡5.000 en tarjeta. Si confirmás que no hubo cargo y el cliente elige SINPE Móvil, cobrá solo los ₡5.000 restantes. Confirmá el ingreso en la cuenta receptora antes de registrar el pago como ₡7.000 en efectivo y ₡5.000 por SINPE. Una captura no sustituye esa verificación.

Si la venta ya quedó cerrada con el reparto incorrecto, primero guardá el número de venta y las referencias necesarias para que la persona encargada revise el caso. En Asystec POS, el manual documenta [Mixto en el registro de la venta](https://asystec.gitbook.io/pos/guias-operativas/sales-and-cash), pero aclara que [Corregir pago](https://asystec.gitbook.io/pos/guias-operativas/cambiar-metodo-pago-factura) no sirve para ventas mixtas ni modifica un XML fiscal ya generado. Reclasificar un pago en caja tampoco cobra ni devuelve dinero por sí solo. No repitás el cobro solo para que el reporte cuadre.

**¿Querés ver cómo queda la venta y su reparto en caja?** [Pedí una demo de Asystec POS](/contact?producto=asystec-pos#coordinar-demo) y probá con dos medios de pago que use tu negocio, sin usar transacciones ni comprobantes reales.
