# Arquitectura y estado

## Implementación actual
Aplicación web autocontenida, sin dependencias externas, con interfaz responsive y almacenamiento local del navegador. El manifiesto y el service worker permiten instalar el shell como PWA y abrir los recursos cacheados.

## Módulos funcionales
- Panel general de ventas y saldos.
- Punto de venta con catálogo, búsqueda, carrito, descuentos y cobro.
- Inventario con alta, edición y ajuste manual.
- Clientes y cuentas por cobrar con registro de abonos.
- Comprobantes imprimibles desde el diálogo del navegador.
- Reportes y exportación CSV.
- Respaldo y restauración JSON.

## Modelo de datos
- `products`: catálogo, precio, SKU, existencias y stock mínimo.
- `sales`: comprobantes, líneas, total, pago y saldo.
- `customers`: clientes.
- `payments`: pagos iniciales y abonos posteriores.
- `settings`: identidad del negocio.

## Persistencia
La versión actual usa `localStorage`. No es una base de datos transaccional ni sincroniza terminales. Antes de operar con datos reales se debe migrar a IndexedDB y añadir validación de integridad, migraciones de esquema, recuperación probada y copias externas.

## Integración Android futura
La referencia usa WebView y código nativo para impresión y contactos. Caja Clara no implementa aún la integración física. La ruta recomendada es una aplicación Android Kotlin con WebView local restringido, puente JavaScript mínimo y validado, adaptadores ESC/POS separados para Bluetooth y USB OTG, permisos runtime y pruebas con impresoras de 58 mm.

## Límites de seguridad y operación
- Sin autenticación, roles, multiusuario ni sincronización.
- Sin impresoras Bluetooth/USB nativas ni lector de códigos integrado a cámara.
- Sin QR bancario dinámico ni QR verificable de comprobante.
- No genera facturas fiscales ni se integra con el SIN de Bolivia.
- Los datos de ejemplo son ficticios.
- No es un sistema listo para producción. No guardar información comercial crítica sin copias externas.
