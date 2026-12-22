# Debajo del Árbol 🎄

Una experiencia web romántica y literaria: un pequeño universo navideño construido para una persona especial.

> Debajo del Colchón guarda sus escritos. Debajo del Árbol guarda lo que siento por ti.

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

## Estructura de la experiencia

1. **Portada** — invitación con el árbol y transición cinematográfica.
2. **El collage** — tablero con fotos, notas y escritos mezclados. Es el corazón del regalo: muestra lo importante que es ella para mí y para mi vida. Cada pieza se abre para leer su mensaje completo.
3. **Regalos** — los cinco sobres interactivos de siempre.
4. **La carta** — cierre emocional con el sobre y la carta línea a línea.

Los escritos de *Debajo del Colchón* ya no son una lista separada: viven como recortes dentro del collage, junto a las fotos y los mensajes nuevos.

## Dónde editar el contenido

| Quieres cambiar | Archivo |
|---|---|
| Las piezas del collage (fotos, notas y escritos) | `js/data/collage.js` |
| Los 5 regalos y su contenido | `js/data/gifts.js` |
| Las canciones y dedicatorias | `js/data/songs.js` |
| La carta final | `js/data/letter.js` |
| Colores, tipografías y sombras | `css/base.css` (tokens `:root`) |
| Textos fijos de la interfaz | `js/components/*.js` |

### Añadir una pieza al collage

Copia un objeto en `js/data/collage.js`. Cada pieza tiene:

- `type`: `photo` (polaroid), `note` (nota manuscrita) o `writing` (recorte de *Debajo del Colchón*).
- `title`, `tag`, `caption`, `text`: lo que se muestra en la pieza y en su lectura completa.
- `src`: ruta de la imagen para `photo` (por ejemplo `assets/cami.jpeg`).
- `x`, `y`: posición sobre el tablero, en porcentaje.
- `rot`, `w`: rotación en grados y ancho en porcentaje.

Las fotos van en `assets/`. Optimízalas antes de subirlas (JPEG/WebP, ≤ 1600 px de ancho). En móvil las piezas se apilan automáticamente en una columna, ignorando `x`/`y`.

### Mover las piezas

En escritorio puedes **arrastrar** cualquier pieza con ratón o dedo: la posición se guarda en `localStorage` (`navidad-debajo-del-arbol:collage-positions:v1`) para que el collage quede como lo deje cada persona. El botón **reiniciar collage ↺** borra esa posición guardada y vuelve a la composición original de `js/data/collage.js`.

También puedes mover una pieza con el **teclado**: tabul hasta ella y usa las flechas (2% por pulsación, 5% con `Shift`). Un clic normal abre el mensaje; un arrastre no.

### Escribir la carta

`js/data/letter.js` tiene un texto de ejemplo. Sustituye `paragraphs` por tus párrafos: cada uno se revela con su propia animación al abrir el sobre. La frase final y la firma ya están en el archivo.

## Decisiones técnicas

- **HTML, CSS y JavaScript puro**, sin build. GitHub Pages publica el repo tal cual.
- **Animaciones** con Web Animations API, IntersectionObserver y un canvas ligero para la nieve. No se usa Framer Motion: es una librería de React y el proyecto elegido no tiene framework.
- **Accesible**: navegación por teclado, `<dialog>` nativo, foco visible, `aria-*` y respeto de `prefers-reduced-motion` (la nieve se desactiva y las revelaciones son inmediatas).
- **Sin datos personales inventados**: nombres, fechas, fotos y canciones son placeholders claramente marcados con corchetes.
