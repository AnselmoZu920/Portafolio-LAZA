# Portafolio — Luis Anselmo Zuñiga Armas

Portafolio personal modernizado con una estética neutra, tipografía limpia y animaciones simplificadas. Desarrollado con HTML5 semántico, CSS3 moderno y JavaScript vanilla sin dependencias pesadas.

**Sitio en producción:** https://anselmozu.netlify.app

## Características

- **Diseño vCard de dos columnas:** barra lateral fija con perfil, descarga directa de CV, datos de contacto y redes sociales; panel principal con navegación por pestañas (`Sobre mí`, `Currículum`, `Portafolio`, `Contacto`).
- **Paleta neutra con tema oscuro y claro:** modo oscuro por defecto con acento arena suave y botón discreto para alternar a tema claro (guardado en `localStorage`).
- **Animaciones simplificadas:** transiciones sutiles y soporte completo para `prefers-reduced-motion`.
- **Portafolio interactivo:** filtrado por categoría (escritorio y selector móvil) y modal accesible de detalle para cada proyecto.
- **Rendimiento y accesibilidad:** imágenes optimizadas en formato WebP, íconos SVG inline, navegación por teclado y etiquetas semánticas/ARIA.
- **Sub-aplicación PokéDex incluida:** versión corregida en [`pokedex/`](pokedex/index.html) con paginación ordenada mediante `Promise.all` y manejo de errores frente a PokéAPI.

## Estructura del proyecto

```text
.
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   ├── docs/
│   │   └── cv-luis-anselmo-zuniga.pdf
│   └── img/
│       ├── avatar.webp
│       ├── favicon.svg
│       ├── project-pokedex.webp
│       ├── project-portfolio.webp
│       └── project-spalua.webp
└── pokedex/
    ├── index.html
    ├── styles.css
    ├── app.js
    └── favicon.svg
```

## Desarrollo local

Como el proyecto es 100 % estático, basta con servir la raíz con cualquier servidor local:

```bash
python3 -m http.server 8080
```

Luego abre `http://localhost:8080` en tu navegador.
