---
title: 'Cómo probar un cierre ciego de caja antes de elegir un POS'
description: 'Simulá un cierre ciego con cajero y supervisor. Comprobá quién ve el efectivo esperado, cómo queda un faltante y qué rastro deja un segundo conteo.'
publishDate: '2026-12-14'
---

En un **cierre ciego**, quien cuenta los billetes y monedas registra lo que encontró sin ver cuánto debería haber en la gaveta. Después, una persona autorizada compara el conteo con el efectivo esperado. Si estás evaluando un POS para un comercio con varios turnos, probalo con dos usuarios distintos: una demostración hecha solo con el perfil administrador no te muestra qué verá el cajero.

## Hacé dos cierres de prueba

Usá una caja y dos usuarios de demo, sin dinero, pagos ni comprobantes reales. En dos turnos separados, simulá un fondo de ₡20.000, cobros en efectivo de ₡12.500 y un retiro de ₡5.000. Para ambos turnos, el efectivo esperado es **₡27.500**. Guardá esa cifra en la hoja del supervisor, no en la del cajero.

| Turno de prueba | Conteo que registra el cajero | Resultado esperado para supervisión |
| --- | ---: | --- |
| Conteo completo | ₡27.500 | Sin diferencia |
| Conteo con faltante | ₡27.000 | Faltante de ₡500 |

En el segundo turno, que el supervisor pida un recuento sin decirle al cajero el monto esperado. Si la cuenta vuelve a dar ₡27.000, la diferencia sigue siendo ₡500. Revisá fondo, retiro y cobros de ese turno antes de registrar una justificación. No hagás un ajuste ficticio para que el reporte cuadre.

## Qué comprobar con cada perfil

- **Cajero:** ¿puede registrar el monto contado sin ver el esperado antes de entregarlo? Revisá también si un reporte o vista previa de impresión se lo muestra durante el conteo.
- **Supervisor:** ¿puede distinguir esperado, contado y diferencia en la caja y el turno correctos? ¿Queda identificado quién registró el conteo y quién lo revisó?
- **Recuento:** si el sistema permite corregir un conteo, preguntá si conserva el primero, la hora, el usuario y el motivo. Si se resuelve fuera del POS, definí dónde quedarán anotados esos datos y quién revisará la diferencia.

El cierre ciego comprueba cómo se recoge el conteo; no explica por sí solo por qué faltó plata. Para revisar tarjeta y SINPE sin mezclarlos con la gaveta, usá la [guía de cierre de caja de minisúper](/blog/como-cuadrar-caja-minisuper).

Si manejás varias cajas o cambios de turno, revisá qué necesitás de un [sistema de control de caja](/soluciones/control-de-caja). [Coordiná una demo de Asystec POS](/contact?producto=asystec-pos#coordinar-demo) y pedí probar el conteo con los permisos de cajero y supervisor. Confirmá en la demo si tu configuración admite el cierre ciego y cómo registra los recuentos.
