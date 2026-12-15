/* ============================================================
   REGALOS — editable
   ------------------------------------------------------------
   Cada regalo tiene:
     id, number, icon ('letter'|'photos'|'music'|'winter'|'plans'),
     title, teaser, blocks[]
   Tipos de bloque disponibles:
     paragraph { text }
     quote     { text }
     note      { text }          -> se muestra en tipografía manuscrita
     photo     { src, caption }  -> src="" muestra un placeholder elegante
     songs     {}                -> usa js/data/songs.js
     plans     { items: [] }
   No inventes detalles de la pareja: los textos son ejemplos.
   ============================================================ */

import { songs } from "./songs.js";

export const gifts = [
  {
    id: "palabras",
    number: "01",
    icon: "letter",
    title: "Palabras que no te he dicho",
    teaser: "Las que se quedaron a medio camino entre la cabeza y la boca. Ahora tienen papel.",
    blocks: [
      { type: "paragraph", text: "Hay frases que se ensayan en silencio y nunca llegan. Se quedan en el trayecto a casa, en una pausa de una conversación, en la última línea de un mensaje que se acaba borrando. Este regalo es simplemente un sitio donde dejarlas salir." },
      { type: "quote", text: "No hace falta que todas las palabras sean grandes. A veces basta con que sean tuyas." },
      { type: "paragraph", text: "Aquí irá la carta que quieras escribirle. Puede ser larga, puede ser corta, puede empezar por una disculpa o por una fecha. Lo importante es que suene a ti, no a una postal." },
      { type: "note", text: "rellena este espacio con tus palabras →" }
    ]
  },
  {
    id: "recuerdos-gallery",
    number: "02",
    icon: "photos",
    title: "Cosas que guardaría para siempre",
    teaser: "Una galería pequeña de instantes que no necesitan explicación.",
    blocks: [
      { type: "paragraph", text: "No son las fotografías perfectas las que se quedan. Son las que tienen un poco de grano, una luz rara, una risa a medio capturar. Estas son las que me gustaría guardar, aunque nadie más las entienda." },
      { type: "photo", src: "", caption: "Aquí va una fotografía tuya. Coloca la ruta en src." },
      { type: "photo", src: "", caption: "Otra imagen, otro momento, otra luz distinta." },
      { type: "paragraph", text: "Si algún día se nos olvida cómo fue, aquí seguirán esperando." }
    ]
  },
  {
    id: "canciones",
    number: "03",
    icon: "music",
    title: "Canciones que tienen tu nombre",
    teaser: "Una colección musical con dedicatorias escritas a mano.",
    blocks: [
      { type: "paragraph", text: "Toda música termina pareciéndose a alguien. Estas son las que, de algún modo, se me quedaron pegadas a ti." },
      { type: "songs", items: songs },
      { type: "note", text: "sustituye los títulos por vuestras canciones →" }
    ]
  },
  {
    id: "diciembre",
    number: "04",
    icon: "winter",
    title: "Diciembre y tú",
    teaser: "Un escrito sobre la Navidad, el frío y lo que significa compartirlo.",
    blocks: [
      { type: "paragraph", text: "Diciembre tiene una manera propia de hacer que todo parezca más cerca. Las calles se llenan de luces que no sirven para nada y, sin embargo, uno se queda mirándolas. Quizá porque nos recuerdan que todavía sabemos ilusionarnos con cosas pequeñas." },
      { type: "paragraph", text: "Si tengo que pensar en esta Navidad, no me vienen imágenes de grandes gestos. Me viene una conversación que se alargó más de lo previsto, el sonido de la puerta al cerrarse, esa costumbre nuestra de decir «ya es tarde» y quedarnos cinco minutos más." },
      { type: "quote", text: "Compartir un momento no es estar en el mismo sitio. Es estar en el mismo tiempo." },
      { type: "paragraph", text: "Esto es lo que quería dejar escrito: que diciembre se llama así, pero que lo que lo hace especial tiene tu nombre." }
    ]
  },
  {
    id: "planes",
    number: "05",
    icon: "plans",
    title: "Lo que todavía nos falta vivir",
    teaser: "Una lista corta de planes guardados para después.",
    blocks: [
      { type: "paragraph", text: "Me gusta pensar que siempre queda algo por hacer. No hace falta que sea extraordinario: a veces es solo una forma nueva de repetir lo que ya nos gusta." },
      { type: "heading", text: "Una lista para ir tachando despacio" },
      {
        type: "plans",
        items: [
          "Volver a ese sitio al que siempre queremos volver.",
          "Cocinar algo sin receta y ver cómo sale.",
          "Una caminata larga sin mirar el reloj.",
          "Escuchar el disco completo, sin saltar ninguna canción.",
          "Escribir juntos algo que ninguno de los dos haya planeado.",
          "Otra Navidad. Y otra después."
        ]
      },
      { type: "note", text: "aquí puedes cambiar los planes por los vuestros →" }
    ]
  }
];
