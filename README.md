# Alleks · Portafolio de Alejandro Mendoza

Sitio personal en React y Vite con la identidad **Relieve Vivo**. Incluye proyectos web, aplicaciones móviles, ilustración y experiencia profesional.

## Desarrollo local

```sh
npm ci
npm run dev
```

Abre la URL de Vite con la ruta `/Portfolio/`. Para probar la versión de producción en local usa `npm run build` seguido de `npm run preview`. Ejecuta `npm run lint` antes de integrar cambios.

## Contenido

- `src/data/profile.js` contiene correo, enlaces y la ruta del CV. El documento que se descarga es `public/cv.pdf`.
- `src/data/projects.js` reúne las fichas. Usa un identificador estable para conservar los enlaces `/Portfolio/#/project/<id>`. La primera imagen de cada serie es local. Algunas capturas adicionales usan Cloudinary y se cargan al navegar por la galería.
- La selección inicial está en `ProjectsSection.jsx`. Las composiciones de teléfonos se definen en `ProjectCard.jsx`. Para proyectos sin capturas se muestra una portada tipográfica.
- `src/data/experiences.js` enlaza cada experiencia con un identificador de proyecto. `src/data/skills.js` contiene las herramientas, los niveles y los patrones. Inicio muestra solo los niveles avanzado y medio; `/Portfolio/#/skills` muestra todo. Los proyectos de cada patrón se obtienen de `projects.js`. Los iconos son símbolos de `public/tech.svg` (Simple Icons, CC0).
- El contacto abre el cliente de correo del visitante con `mailto:`. También permite copiar la dirección. No se guardan mensajes ni se requiere un servidor de correo.

## Identidad y movimiento

Los SVG de la firma, la trama y los tokens de la propuesta 04 están en `src/assets/relieve/`. Las tres fuentes y sus licencias se sirven desde `public/fonts/`.

`HeroSection/fold.js` dibuja el pliegue con WebGL2 en una sola llamada y `Relief.jsx` controla la pausa y la visibilidad. La animación se detiene fuera de la vista y en pestañas inactivas. Si el equipo va lento baja la resolución y, en último caso, deja la figura fija. Sin WebGL2 se muestra `src/assets/relieve/pliegue.webp`. Con movimiento reducido se inicia en pausa.

El contacto usa la misma figura reflejada (`ContactFold.jsx`): se despliega una vez al llegar y queda fija detrás del pie. Los encuadres `heroView` y `contactView` están en `fold.js`. Los esquemas de cada patrón se dibujan en `atoms/PatternArt.jsx`.

La jerarquía combina tamaño, peso y tono: `--fg` para nombres y títulos, `--soft` para lectura, `--muted` para datos de apoyo. Las entradas usan `useReveal(id)`: escalona los hijos del bloque una sola vez por visita. Los cambios de tema y de categoría pasan por `utils/transition.js` (View Transitions, con cambio inmediato si no hay soporte). Lo que se activa con teclado no se anima.

Los textos mantienen un contraste mínimo de 7:1 y 14 px. Usa `--accent-text` para texto e interacción, `--accent` solo para iconos y trazos, y `--edge` para el borde de los botones.

## Comprobación antes de publicar

1. Revisa la portada en ambos temas, con teclado y con movimiento reducido.
2. Cambia el filtro, abre una ficha y regresa al catálogo. Verifica las flechas, el gesto horizontal y el cierre con Escape en la galería.
3. Prueba la descarga del CV, los enlaces sociales y la copia del correo.
4. Conserva la base `/Portfolio/` de `vite.config.js` para GitHub Pages. Si cambia el nombre del repositorio, ajusta también `homepage` en `package.json`.
