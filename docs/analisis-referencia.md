# Análisis de la referencia Orderqo POS

## Observaciones del vídeo
- Se observa una demostración comercial usando teléfonos Android.
- El flujo visible comprende catálogo, selección de productos, carrito, cobro y confirmación.
- Se observa una impresora térmica compacta y un comprobante impreso con líneas de productos, total en rupias y un código QR.
- La interfaz incluye paneles de gestión y configuración de impresión.

## Evidencia técnica del APK
- Identificador de paquete: `com.qrmflow.print`.
- Actividad principal: `com.qrmflow.print.MainActivity`.
- Implementación basada en Android WebView.
- Referencias a un puente de contactos (`ContactsBridge`).
- Referencias a impresoras Bluetooth y USB OTG, selección de impresora, prueba de impresión y olvido de impresora emparejada.
- Se identifica la ruta `/api/public/printing/android-job` en cadenas del APK.
- Aparecen referencias explícitas a impresión de 58 mm y a una impresión de prueba que no debe confundirse con una factura.

## Lo que no puede concluirse
El vídeo y el APK no permiten reconstruir el backend, la base de datos, los permisos de usuarios, la sincronización ni la lógica completa de inventario. No se debe presentar ninguna inferencia como función confirmada.

## Decisiones para Caja Clara
- Nombre e interfaz originales en español.
- Moneda inicial bolivianos (BOB), no la rupia que aparece en el recibo de la referencia.
- Núcleo web desacoplado de integraciones Android.
- No se copia código, marca, recursos visuales ni endpoints privados de Orderqo.
- La impresión del navegador no equivale a impresión ESC/POS Bluetooth/USB; esa integración requiere un módulo Android propio y pruebas con hardware.
- El QR del comprobante de referencia no se replica como si fuera un QR bancario funcional. Caja Clara no incorpora todavía QR dinámico.
