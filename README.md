# Alleks · Portafolio de Alejandro Mendoza

Sitio personal en React y Vite con la identidad **Relieve Vivo**. Incluye proyectos web, aplicaciones móviles, ilustración y experiencia profesional.

## Desarrollo local

```sh
npm ci
npm run dev
```

Abre la URL de Vite con la ruta `/Portfolio/`. Para probar la versión de producción en local usa `npm run build` seguido de `npm run preview`. Ejecuta `npm run lint` antes de integrar cambios.

## Contenido

- `src/data/profile.js` contiene correo, teléfono, enlaces y la ruta del CV. El documento que se descarga es `public/cv.pdf`.
- `src/data/projects.js` reúne las fichas. Usa un identificador estable para conservar los enlaces `/Portfolio/#/project/<id>`. La primera imagen de cada serie es local. Algunas capturas adicionales usan Cloudinary y se cargan al navegar por la galería.
- La selección inicial está en `ProjectsSection.jsx`. Las composiciones de teléfonos se definen en `ProjectCard.jsx`. Para proyectos sin capturas se muestra una portada tipográfica.
- `src/data/experiences.js` enlaza cada experiencia con un identificador de proyecto. `src/data/skills.js` contiene las herramientas y los niveles de dominio.
- El contacto abre el cliente de correo del visitante con `mailto:`. También permite copiar la dirección. No se guardan mensajes ni se requiere un servidor de correo.

## Identidad y movimiento

Los SVG de la firma, la trama y los tokens de la propuesta 04 están en `src/assets/relieve/`. Las tres fuentes y sus licencias se sirven desde `public/fonts/`.

`HeroSection/Relief.jsx` dibuja el pliegue con 208 secciones elípticas. Su animación se detiene fuera de la vista y en pestañas inactivas. Con movimiento reducido se inicia en pausa. El control permite reanudarla de forma explícita.

## Comprobación antes de publicar

1. Revisa la portada en ambos temas, con teclado y con movimiento reducido.
2. Cambia el filtro, abre una ficha y regresa al catálogo. Verifica las flechas, el gesto horizontal y el cierre con Escape en la galería.
3. Prueba la descarga del CV, los enlaces sociales y la copia del correo.
4. Conserva la base `/Portfolio/` de `vite.config.js` para GitHub Pages. Si cambia el nombre del repositorio, ajusta también `homepage` en `package.json`.
