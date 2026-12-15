# PROMPT — NAVIDAD DEBAJO DEL ÁRBOL 🎄

Actúa como un Senior Frontend Developer, Creative Developer y UI/UX Designer especializado en experiencias web interactivas, storytelling digital y diseño editorial.

Quiero desarrollar una experiencia web romántica, literaria e interactiva llamada **«Debajo del Árbol»**, alojada en el repositorio `navidad-debajo-del-arbol`.

## 1. Concepto y propósito

Esta página es un regalo navideño para mi novia.

El concepto nace como un juego de palabras y una extensión conceptual de su proyecto personal:

https://debajo-del-colchon.vercel.app/

Su página tiene una identidad relacionada con escritos, bitácoras, colecciones, pensamientos y referencias culturales.

Quiero crear una contraparte navideña que conserve esa sensibilidad literaria, pero tenga una identidad visual propia.

La idea central es:

«Hay cosas que se guardan debajo del colchón, otras que se escriben en secreto... y algunas que merecen estar debajo del árbol».

La página debe sentirse como un pequeño universo navideño construido especialmente para ella. No debe parecer una plantilla genérica de Navidad ni una página comercial.

## 2. Stack tecnológico

Utilizar:

-html, css,js (compatible para github pages)

No implementar backend ni autenticación. El contenido puede estar definido en archivos locales de datos.

## 3. Dirección artística y diseño

Crear una estética editorial navideña con inspiración en:

- Libros antiguos y diarios personales.
- Revistas literarias independientes.
- Papelería vintage.
- Navidad cálida y nostálgica.
- Fotografía cinematográfica analógica.

### Paleta de colores

- Verde bosque: #172D27.
- Verde musgo: #52665A.
- Crema papel: #F5EBDD.
- Dorado envejecido: #C6A56A.
- Vino tinto: #713D43.
- Marrón tinta: #493A32.

### Tipografía

Combinar:

- Serif editorial para títulos (Cormorant Garamond o Playfair Display).
- Sans serif discreta para textos secundarios (Inter).
- Tipografía manuscrita para anotaciones y pequeños detalles.

### Recursos visuales

- Texturas sutiles de papel.
- Iluminación cálida.
- Grano fotográfico.
- Pequeñas estrellas.
- Luces navideñas.
- Nieve animada.
- Bordes finos y separadores editoriales.
- Sobres, etiquetas y cintas de regalo.

Evitar excesos de rojo y verde saturado, emojis gigantes, gradientes genéricos y efectos visuales exagerados.

## 4. Estructura de la experiencia

### A. Portada — Una invitación especial

Crear una pantalla inicial inmersiva.

Mostrar un árbol de Navidad iluminado en una habitación acogedora, con regalos debajo.

Título principal:

«Debajo del Árbol»

Subtítulo:

«Un lugar para guardar lo que importa».

Texto introductorio:

«Hay regalos que no necesitan envoltura, recuerdos que no necesitan fotografías y palabras que merecen encontrar su lugar».

Incluir un botón:

«Descubrir lo que hay debajo».

Al pulsarlo, realizar una transición cinematográfica hacia el contenido principal.

### B. El inventario de regalos

Crear una sección editorial que presente varios regalos interactivos.

Cada regalo debe ser una tarjeta visual con ilustración o elemento gráfico propio.

Regalos:

1. **Palabras que no te he dicho**
   Una carta personal que se revela al abrir el regalo.

2. **Cosas que guardaría para siempre**
   Una pequeña galería de fotografías y recuerdos.

3. **Canciones que tienen tu nombre**
   Una colección musical con canciones y pequeñas dedicatorias.

4. **Diciembre y tú**
   Un escrito literario sobre ella, la Navidad y lo que significa compartir momentos juntos.

5. **Lo que todavía nos falta vivir**
   Una colección de pequeños planes y experiencias que me gustaría compartir con ella.

Cada regalo debe tener una animación de apertura y una experiencia visual diferente.

### C. Colección de escritos

Inspirándose conceptualmente en Debajo del Colchón, crear una colección de pequeñas publicaciones.

Presentarlas como entradas de un diario o archivo literario.

Entradas iniciales:

- 001 — Una casualidad bastante bonita.
- 002 — Cosas que me recuerdan a ti.
- 003 — Diciembre y tú.
- 004 — Lo que pondría debajo del árbol.
- 005 — Un lugar al que siempre quisiera volver.

Cada entrada debe poder abrirse y mostrar un escrito completo.

Utilizar textos de ejemplo editables. No inventar historias específicas de la pareja.

### D. El árbol de los recuerdos

Crear un árbol de Navidad interactivo.

Sus luces o adornos representan recuerdos.

Al hacer clic sobre cada adorno, abrir una pequeña ventana con:
- Una fotografía.
- Una fecha.
- Una dedicatoria.
- Una pequeña anécdota.

Permitir agregar y modificar recuerdos fácilmente desde un archivo de datos.

### E. El regalo final — Una carta

Esta es la sección emocional más importante.

Crear un sobre navideño con sello de cera.

Al hacer clic:
- El sello se rompe visualmente.
- El sobre se abre.
- Aparece una carta sobre papel envejecido.
- El texto se revela progresivamente con una animación elegante.

Título:

«Para ti, en esta Navidad».

El cuerpo de la carta debe ser un placeholder editable para que pueda escribir personalmente el mensaje.

Finalizar con:

«Hay muchos lugares donde guardar recuerdos, pero este año quería dejarte uno debajo del árbol».

Firmar:

«Con cariño, alguien que tuvo la suerte de encontrarte».

Todo debe poder editarse fácilmente.

## 5. Animaciones e interacciones

Implementar con Framer Motion:

- Nieve cayendo suavemente en el fondo.
- Luces del árbol parpadeando discretamente.
- Apertura de regalos.
- Transiciones suaves entre secciones.
- Efectos hover en tarjetas.
- Apertura del sobre.
- Revelación progresiva de textos.
- Aparición de pequeños destellos al completar interacciones.

Las animaciones deben ser fluidas y elegantes, sin perjudicar el rendimiento.

Respetar `prefers-reduced-motion`.

## 6. Experiencia de usuario

La navegación debe sentirse como explorar un pequeño archivo navideño.

Incluir:
- Navegación sencilla.
- Indicadores de progreso si tienen sentido.
- Diseño responsive para móviles y escritorio.
- Transiciones entre secciones.
- Una experiencia intuitiva sin instrucciones extensas.

No obligar a la visitante a recorrer todas las secciones en orden.

## 7. Arquitectura y organización

Separar los componentes:

- `HeroSection`
- `GiftCollection`
- `GiftCard`
- `WritingCollection`
- `WritingEntry`
- `MemoryTree`
- `MemoryOrnament`
- `FinalLetter`
- `Snowfall`
- `ChristmasLights`
- `Navigation`

Separar los contenidos editables en archivos como:

- `src/data/gifts.ts`
- `src/data/writings.ts`
- `src/data/memories.ts`
- `src/data/songs.ts`
- `src/data/letter.ts`

Dejar comentarios indicando dónde reemplazar textos, imágenes, fechas y enlaces musicales.

## 8. Consideraciones técnicas

- Optimizar imágenes y recursos.
- Evitar dependencias innecesarias.
- Utilizar componentes accesibles.
- Garantizar buen rendimiento en dispositivos móviles.
- No utilizar imágenes aleatorias de personas ni inventar fotografías de pareja.
- Utilizar placeholders elegantes donde falte contenido personal.
- No agregar funcionalidades que no tengan un propósito dentro de la experiencia.

## 9. Resultado esperado

Construir una página funcional, visualmente pulida y completamente interactiva.

No quiero solamente un wireframe ni una propuesta visual estática.

Quiero que implementes todas las secciones, animaciones, interacciones y navegación.

La prioridad es conseguir una experiencia que transmita nostalgia, cariño, intimidad y magia navideña.

**La esencia del proyecto:**

«Debajo del Colchón guarda sus escritos. Debajo del Árbol guarda mi regalo».

Desarrolla la experiencia con criterio creativo propio, cuidando especialmente los detalles visuales y la coherencia narrativa.