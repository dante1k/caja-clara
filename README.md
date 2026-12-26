# Caja Clara

**Punto de venta e inventario en español. Moneda inicial: bolivianos (BOB).**

Caja Clara es una implementación independiente basada en los flujos observables de una demostración de Orderqo POS. No reutiliza código, marca ni recursos propietarios de esa aplicación.

## Ejecutar
La aplicación es estática y no necesita dependencias:
1. Clona o descarga este repositorio.
2. Abre una terminal en la carpeta.
3. Ejecuta `python -m http.server 8080`.
4. Visita `http://localhost:8080`.
5. En Android Chrome, abre el menú y selecciona **Instalar aplicación** cuando esté disponible.

También puedes abrir `index.html` directamente para una prueba rápida; el service worker y la instalación PWA requieren un origen seguro (localhost o HTTPS).

## Funciones implementadas
- Panel general con ventas acumuladas, cobros, saldos y últimas ventas.
- Punto de venta con búsqueda por nombre o SKU, catálogo, carrito y descuentos.
- Registro de cobros en efectivo, transferencia/QR, pago mixto y crédito.
- Inventario con altas, edición, ajustes y alertas de stock bajo.
- Clientes y cuentas por cobrar con registro de abonos.
- Comprobantes imprimibles desde el navegador.
- Reportes básicos, exportación CSV y respaldo/restauración JSON.
- Manifiesto y caché PWA para los recursos de la aplicación.

## Pruebas
GitHub Actions ejecuta pruebas automáticas de sintaxis JavaScript y presencia de flujos principales en cada push y pull request.

## Límites importantes
Esta versión es un **MVP local**, no un sistema de caja de producción:
- Los datos se guardan en `localStorage` del navegador; no existe servidor, sincronización ni multiusuario.
- No hay autenticación, roles ni auditoría inmutable.
- No incluye impresión ESC/POS Bluetooth/USB nativa, lector de códigos por cámara ni cajón de dinero.
- La impresión utiliza el diálogo del navegador; todavía no genera QR dinámico de pago ni QR verificable de recibo.
- No genera facturación fiscal ni se integra con el SIN de Bolivia.
- Los productos precargados son ficticios. Elimínalos y registra el catálogo real antes de probar operaciones propias.

No guardes datos comerciales críticos en esta versión sin exportar respaldos externos.

## Arquitectura y referencia
Consulta:
- [Análisis de Orderqo](docs/analisis-referencia.md)
- [Arquitectura y límites](docs/arquitectura.md)

La ruta técnica recomendada es migrar persistencia a IndexedDB transaccional y después desarrollar una app Android Kotlin con puente WebView seguro y adaptadores ESC/POS para Bluetooth y USB OTG, probados con impresoras físicas de 58 mm.

## Licencia
MIT. Consulta [LICENSE](LICENSE).
