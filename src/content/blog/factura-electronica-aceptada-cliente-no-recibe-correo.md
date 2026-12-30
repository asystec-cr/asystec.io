---
title: "El cliente no recibió la factura electrónica: qué revisar si Hacienda ya la aceptó"
description: "Verificá la clave original, el estado del correo y los archivos antes de reenviar una factura electrónica aceptada en Costa Rica."
publishDate: "2026-12-30"
---

El cliente dice que no le llegó la factura. Si ya verificaste que Hacienda aceptó el comprobante, conservá esa misma factura y revisá cómo se le entregó. Una respuesta de Hacienda y una confirmación de correo son dos cosas distintas. Este artículo trata el caso ya aceptado: el [artículo 18 del Reglamento de Comprobantes Electrónicos](https://www.hacienda.go.cr/docs/REGLAMENTO_DE_COMPROBANTES_ELECTRONICOS.pdf#page=23) dispone que el emisor-receptor electrónico entregue el comprobante y su representación gráfica por el medio acordado al realizarse la operación, aun sin respuesta fiscal (para el emisor-receptor no confirmante, cuando el cliente lo solicita). La confirmación de Hacienda se entrega al recibirla.

## 1. Ubicá la factura original

Buscá el comprobante por su clave y confirmá el emisor, el receptor y el estado de Hacienda. Si tenés solo el PDF, buscá también el XML de respuesta antes de darlo por aceptado. Si la respuesta sigue pendiente, revisá el estado del documento original antes de intentar otra emisión.

El **mensaje del receptor** (`MensajeReceptor`) puede referirse a la misma clave, pero no prueba que Hacienda aceptó la factura original. La [estructura oficial de comprobantes electrónicos](https://www.hacienda.go.cr/docs/ANEXOS_Y_ESTRUCTURAS_V4.4.pdf#page=61) distingue ambos mensajes. Para verificar la aceptación, buscá la respuesta de Hacienda que corresponde a la factura, no la confirmación del receptor.

## 2. Revisá qué pasó con el correo

- **El envío está en proceso:** confirmá si el sistema todavía lo está preparando o tiene un intento pendiente. Evitá crear varios envíos mientras no conozcás ese estado.
- **El correo rebotó:** confirmá la dirección exacta con tu contacto habitual. No inventés otra variante de la dirección.
- **El sistema dice que lo envió:** compará el destino con el correo confirmado y pedile al cliente que revise correo no deseado o cuarentena. La etiqueta del sistema no prueba que esté en su bandeja.

Si al cliente **sí le llegó el PDF pero no el XML**, no tratés el correo como perdido ni emitás otra factura. Confirmá cuál archivo falta o no se puede abrir. Si su empresa usa un buzón distinto para recibir XML, verificá que esté autorizado y acordá por cuál canal entregar el archivo faltante de la misma clave. Cambiar el destino del reenvío no cambia quién figura como receptor en la factura.

## 3. Entregá el mismo comprobante

Una vez confirmado el destinatario, entregá el XML original, la respuesta de Hacienda y el PDF mediante el canal acordado. La [guía de consulta de comprobantes emitidos en Tico Factura](https://www.hacienda.go.cr/docs/GuiaparaConsultasdecomprobantesemitidos-v01.pdf#page=7) describe la descarga de los dos XML y el PDF, además del envío por correo. Antes de compartirlos, verificá que corresponden al mismo comprobante y que el destinatario está autorizado para recibirlos.

Si descargaste varios comprobantes juntos, no confiés solo en el nombre de los archivos. Compará la clave del XML de la factura con la del XML de respuesta. Abrí el PDF y cotejá el emisor, el receptor y el consecutivo con la factura que encontraste. Si un adjunto no coincide, descargalo de nuevo desde el comprobante original antes de reenviar.

**Ejemplo ficticio:** emitiste una factura por ₡24.000. Hacienda la aceptó, pero el correo rebotó. Confirmás el buzón, reenviás los archivos de la misma clave y pedís que verifiquen que pueden abrirlos. La venta sigue siendo una sola por ₡24.000. Si lo que estaba mal era el monto o el receptor en el comprobante, separá esa corrección del problema de correo.

¿Ya usás Factura Pro y todavía te falta un archivo? [Pedí soporte para clientes](/contact#soporte) e indicá qué falta: el XML original, la respuesta de Hacienda o el PDF. No compartás contraseñas, PIN ni llaves.

## Probalo antes de elegir un sistema

En una [demo de Factura Pro](/contact?producto=factura-pro#coordinar-demo), usá una factura ficticia y preguntá dónde se comprueba la respuesta de Hacienda y dónde se revisa qué pasó con la entrega. Pedí ver cómo recuperar los tres archivos del mismo documento sin generar otra factura. Las opciones y permisos de reenvío se revisan en la demo. Conocé más sobre [Factura Pro](/facturacionapp).
