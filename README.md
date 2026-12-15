# Debajo del Árbol 🎄

Una experiencia web romántica y literaria: un pequeño universo navideño construido para una persona especial.

> Debajo del Colchón guarda sus escritos. Debajo del Árbol guarda mi regalo.

## Verlo en local

No hay build, ni `npm install`, ni dependencias que mantener. Los módulos ES necesitan servirse por HTTP:

```bash
python3 -m http.server 8000
```

Abre `http://localhost:8000`.

## Publicar en GitHub Pages

1. Sube los archivos a la rama `main`.
2. En el repo: **Settings → Pages → Build and deployment**.
3. **Source:** *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
4. Guarda. La URL será `https://<usuario>.github.io/navidad-debajo-del-arbol/`.

No hace falta configurar un `base`: todas las rutas son relativas.

## Dónde editar el contenido

| Quieres cambiar | Archivo |
|---|---|
| Los 5 regalos y su contenido | `js/data/gifts.js` |
| Las canciones y dedicatorias | `js/data/songs.js` |
| Los 5 escritos completos | `js/data/writings.js` |
| Los recuerdos del árbol (y su posición) | `js/data/memories.js` |
| La carta final | `js/data/letter.js` |
| Colores, tipografías y sombras | `css/base.css` (tokens `:root`) |
| Textos fijos de la interfaz | `js/components/*.js` |

### Añadir un recuerdo

Copia un objeto en `js/data/memories.js` y cambia sus valores:

- `x`, `y`: posición del adorno sobre el árbol, en porcentaje.
- `color`: color del adorno.
- `photo`: ruta de la imagen, por ejemplo `assets/memories/nombre.jpg`. Si lo dejas vacío, se muestra un placeholder elegante.
- `date`, `dedication`, `anecdote`: texto del recuerdo.

Las fotos van en `assets/memories/`. Optimízalas antes de subirlas (JPEG/WebP, ≤ 1600 px de ancho).

### Escribir la carta

`js/data/letter.js` tiene un texto de ejemplo. Sustituye `paragraphs` por tus párrafos: cada uno se revela con su propia animación al abrir el sobre. La frase final y la firma ya están en el archivo.

## Decisiones técnicas

- **HTML, CSS y JavaScript puro**, sin build. GitHub Pages publica el repo tal cual.
- **Animaciones** con Web Animations API, IntersectionObserver y un canvas ligero para la nieve. No se usa Framer Motion: es una librería de React y el proyecto elegido no tiene framework.
- **Accesible**: navegación por teclado, `<dialog>` nativo, foco visible, `aria-*` y respeto de `prefers-reduced-motion` (la nieve se desactiva y las revelaciones son inmediatas).
- **Sin datos personales inventados**: nombres, fechas, fotos y canciones son placeholders claramente marcados con corchetes.
