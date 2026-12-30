# RS Code — Sitio Web Corporativo

Sitio web profesional, limpio y minimalista para **RS Code** (Armenia, Quindío), desarrollado con **React + Vite + Tailwind CSS**.

## Características incluidas
- **Paleta estricta:** Blanco puro (`#FFFFFF`) y azul pizarra oscuro (`#1E2C3A`).
- **Logo geométrico RS:** Integrado en SVG nítido de doble línea.
- **Secciones completas:** Inicio, Sobre Nosotros (4 pilares), Proyectos realizados (con filtro por categoría y modal de caso de éxito), Equipo de trabajo, Clientes & Testimonios de Armenia y sección de Contacto directo a WhatsApp.
- **Botón flotante de WhatsApp:** Integrado en toda la navegación.

## Cómo ejecutar el proyecto en tu computador

1. Descomprime esta carpeta `rs-code-web`.
2. Abre una terminal dentro de la carpeta.
3. Instala las dependencias:
   ```bash
   npm install
   ```
4. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Abre el enlace que te muestra la terminal (usualmente `http://localhost:5173`).

## Personalizar tu número de WhatsApp
Abre `src/App.jsx` y cambia la línea 28:
```js
const WHATSAPP_NUMBER = "573001234567"; // Pon tu número con código de país (57) sin "+" ni espacios
```
