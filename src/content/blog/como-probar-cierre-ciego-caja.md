---
title: 'Cómo probar un cierre ciego de caja antes de elegir un POS'
description: 'Simulá un cierre ciego con cajero y supervisor. Comprobá quién ve el efectivo esperado, cómo queda un faltante y qué rastro deja un segundo conteo.'
publishDate: '2026-12-14'
---

En un **cierre ciego**, quien cuenta los billetes y monedas registra lo que encontró sin ver cuánto debería haber en la gaveta. Después, una persona autorizada compara el conteo con el efectivo esperado. Si estás evaluando un POS para un comercio con varios turnos, probalo con dos usuarios distintos: una demostración hecha solo con el perfil administrador no te muestra qué verá el cajero.

## Hacé dos cierres de prueba

Usá una caja y dos usuarios de demo, sin dinero, pagos ni comprobantes reales. Simulá dos turnos separados en la misma caja, con fondo de ₡20.000 en cada uno. En el primero, registrá cobros en efectivo de ₡12.500 y un retiro de ₡5.000. En el segundo, registrá ₡10.000 en efectivo y un retiro de ₡4.000. Guardá los montos esperados en la hoja del supervisor, no en la del cajero.

| Turno de prueba | Efectivo esperado | Conteo del cajero | Diferencia |
| --- | ---: | ---: | ---: |
| 1 · Conteo completo | ₡27.500 | ₡27.500 | ₡0 |
| 2 · Conteo con faltante | ₡26.000 | ₡25.500 | Faltante de ₡500 |

En el segundo turno, que el supervisor pida un recuento sin decirle al cajero el monto esperado. Si la cuenta vuelve a dar ₡25.500, la diferencia sigue siendo ₡500. Si el reporte muestra un faltante de ₡2.000, revisá si comparaste el conteo con los ₡27.500 del turno anterior. Verificá caja, turno, fondo, retiro y cobros antes de registrar una justificación. No hagás un ajuste ficticio para que el reporte cuadre.

Si la operación deja efectivo para el siguiente turno, separá ese fondo del retiro de cierre. En el segundo ejemplo, si dejás ₡20.000 y retirás ₡5.500 de lo contado, ambos montos suman los ₡25.500 físicos. El faltante sigue siendo ₡500: cambiar cuánto queda en la gaveta no lo corrige. Al iniciar el siguiente turno, verificá que no se sumen dos veces esos ₡20.000.

## Qué comprobar con cada perfil

- **Cajero:** ¿puede registrar el monto contado sin ver el esperado antes de entregarlo? Revisá también si un reporte o vista previa de impresión se lo muestra durante el conteo.
- **Supervisor:** ¿puede distinguir esperado, contado y diferencia en la caja y el turno correctos? ¿Queda identificado quién registró el conteo y quién lo revisó?
- **Recuento:** si el sistema permite corregir un conteo, preguntá si conserva el primero, la hora, el usuario y el motivo. Si se resuelve fuera del POS, definí dónde quedarán anotados esos datos y quién revisará la diferencia.

## Si el POS muestra el monto esperado antes del conteo

Si el esperado aparece solo al abrir un reporte, el cajero puede anotar el efectivo contado, la caja, el turno y la hora antes de consultarlo. Si el POS muestra el esperado en la misma pantalla de cierre, hacé el conteo y dejalo registrado fuera de esa pantalla antes de abrirla. Si el cajero ya vio el monto esperado, no tratés ese conteo como ciego. El supervisor compara ese registro con el esperado y, si pide un recuento, conserva los dos montos. En el ejemplo, anotá primero ₡25.500; solo después comparalo con los ₡26.000 del reporte. Esto ayuda a mantener un conteo independiente, pero no equivale a que el POS oculte el esperado por permisos.

El cierre ciego comprueba cómo se recoge el conteo; no explica por sí solo por qué faltó plata. Para revisar tarjeta y SINPE sin mezclarlos con la gaveta, usá la [guía de cierre de caja de minisúper](/blog/como-cuadrar-caja-minisuper).

Si manejás varias cajas o cambios de turno, revisá qué necesitás de un [sistema de control de caja](/soluciones/control-de-caja). [Coordiná una demo de Asystec POS](/contact?producto=asystec-pos#coordinar-demo) y pedí probar el conteo con los permisos de cajero y supervisor. Confirmá en la demo si tu configuración admite el cierre ciego y cómo registra los recuentos.
