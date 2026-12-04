# 尺八 El camino del shakuhachi

Guía en español para **construir** un shakuhachi 1.8 (Re) con **herramientas manuales** y **aprender a tocarlo**.

**➜ [Abrir la guía](https://kanarath.github.io/shakuhachi/)**

![Shakuhachi de frente](img/flauta_frente.png)

- Tres caminos de construcción: **bambú**, **PVC** y **madera**, paso a paso, con dibujos acotados y plantillas 1:1.
- Catálogo de herramientas manuales con enlaces de compra (consultados el 4-12-2026).
- Escuelas **Kinko** y **Tozan**: digitaciones con sonido, técnicas y melodías de dominio público.
- Afinador con micrófono, metrónomo, progreso guardado, uso sin conexión e impresión.

> Las medidas salen de contrastar fuentes publicadas; aún no se ha construido una flauta siguiendo exactamente esta guía.
> Detalle en la página [Fuentes](https://kanarath.github.io/shakuhachi/#/fuentes).

## Para desarrollar

Web estática, sin compilación ni dependencias.

```bash
npm run servir   # http://localhost:5520
npm test
blender -b --factory-startup --python herramientas/render.py   # regenera los renders
```

Si cambias ficheros, sube la versión de `CACHE` en `sw.js`.

---
KANARATH 楽器工房 · 一音成仏
