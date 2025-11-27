# GuanabanaWeb — Cambios responsive y optimizaciones móviles

Resumen de mejoras realizadas (27 Nov 2025):

- Implementé un menú "hamburguesa" accesible en el header con animación pulida.
 - Añadí tipografía fluida y mejoras de layout para pantallas grandes (PC).
 - Implementé un enlace "skip-to-content" y mejoré la semántica (id="main") para accesibilidad y navegación con teclado en desktop.

Archivos modificados:
- `index.html`, `productos.html`, `contacto.html`, `carrito.html`, `historia.html`, `beneficios.html` — overlay, toggle y lazy-loading.
- `css/style.css` — animación transform-based, overlay, prefers-reduced-motion, mobile performance tweaks.
- `script.js` — focus trap, bloqueo de scroll, cierre por ESC/overlay y animación smoothing.

Cómo probar localmente (Windows PowerShell)

1) Abrir terminal en la carpeta del proyecto:
```powershell
cd "e:\IDSM\arquitectura\VI CICLO\Innovación Tecnológica 2025-II\GuanabanaWeb"
```

2) Ejecutar un servidor local con Python (uno de los métodos más simples):
```powershell
python -m http.server 5500
# Abrir http://localhost:5500
```

3) En el navegador usar DevTools → Toggle device toolbar (Ctrl+Shift+M) para simular móviles y probar:

Pruebas recomendadas en desktop (PC):
- Ver el sitio a 1366×768, 1440×900 y 1920×1080 para confirmar que la tipografía fluida y el layout se adaptan.
- Usar herramientas de Lighthouse (DevTools) para revisar performance, accesibilidad y Best Practices.
- Probar dispositivos táctiles o simular touch en DevTools para validar scroll y overlay en pantallas grandes con touch.

Siguientes mejoras sugeridas (opcionales):

Si quieres, hago cualquiera de las mejoras siguientes automáticamente: animación extra, generación de srcset para imágenes o convertir las páginas en un pequeño sitio estático con herramientas como Eleventy o Hugo.

Si te parece bien, puedo ahora:
- Generar versiones optimizadas de las imágenes (webp + srcset) y actualizar los HTML para servir imágenes adaptativas.
- Minificar CSS y JS para preparar una versión lista para producción.
