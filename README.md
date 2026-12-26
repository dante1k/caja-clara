# Caja Clara

Punto de venta e inventario en español. Moneda inicial: bolivianos (BOB).

## Descargar el proyecto
Descarga `caja-clara-inicial.zip` desde la raíz del repositorio y extrae su carpeta `caja-clara`.

## Ejecutar
1. Abre la carpeta del proyecto.
2. Ejecuta `python -m http.server 8080`.
3. Visita `http://localhost:8080`.
4. En Android Chrome puedes instalar la PWA desde el menú del navegador.

## Funciones del MVP
- Panel de ventas, cobros y saldos.
- Catálogo, carrito, descuentos y comprobantes.
- Inventario, stock mínimo y ajustes.
- Clientes, cuentas pendientes y abonos parciales.
- Reportes, calculadora, CSV y respaldo JSON.
- PWA con caché de recursos estáticos.

## Límites importantes
Es una versión MVP local. Usa `localStorage`; no tiene servidor, autenticación, sincronización, impresión Bluetooth/USB nativa, QR dinámico ni facturación electrónica del SIN. Los productos de ejemplo son ficticios. No usar para caja de producción hasta completar las brechas documentadas.

## Referencia analizada
El vídeo muestra el flujo de venta, catálogo y recibo impreso en térmica de 58 mm. El APK evidencia WebView, puente Android de contactos y compatibilidad de impresión Bluetooth/USB OTG. Consulta `docs/analisis-referencia.md` dentro del ZIP.

Licencia MIT. No se reutiliza código ni recursos propietarios de Orderqo.