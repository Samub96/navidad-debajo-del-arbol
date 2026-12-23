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
      { type: "paragraph", text: "Hay frases que se ensayan en silencio y nunca llegan. tal vez por temor, por duda o por la simple razón de que no se atreven a salir. Este regalo es simplemente un sitio donde dejarlas salir." },
      { type: "quote", text: "Basicamente  sabes lo que siento por ti, pero eso no quita que me guste decirlo." },
      { type: "paragraph", text: "No sé si haya muchas cosas que todavía no sepas de lo que siento por ti. Siempre he intentado ser directo con mis sentimientos y demostrarte lo importante que eres para mí. Ha sido tan bonito coincidir contigo que, sinceramente, pocas cosas me quedan por decirte. Quizás lo único que no te he dicho con suficiente claridad es que me ilusiona imaginar una vida a tu lado; tanto, que si algún día se presenta la oportunidad, sería capaz de hacer mis maletas, dejar muchas cosas atrás y comenzar una nueva etapa contigo. No sé qué nos tenga preparado el futuro, pero sí sé que me encantaría seguir construyéndolo contigo" },
      { type: "note", text: "Abre la siguiente carta →" }
    ]
  },
  {
    id: "recuerdos-gallery",
    number: "02",
    icon: "photos",
    title: "Cosas que guardaría para siempre",
    teaser: "Una galería pequeña de instantes que no necesitan explicación.",
    blocks: [
      { type: "paragraph", text: "La noche de gala fue, sin duda, uno de esos recuerdos que se quedan guardados para siempre. Solo nosotros conocemos todo el contexto de lo que pasó aquella noche, pero hay algo que difícilmente podría olvidar: cómo te veías con ese vestido. Tenías una combinación de elegancia, porte y encanto que me dejó completamente embobado. No sé si en ese momento teníamos muy claro qué estaba pasando entre nosotros; recuerdo incluso que intentaba hacerme el desentendido con algunas indirectas tuyas para evitar cualquier momento incómodo. Pero, siendo sincero, desde aquella noche algo cambió en mi cabeza. Me costaba dejar de mirarte y creo que, sin darme cuenta, ya estabas haciendo un desastre bastante bonito en mi cabeza, cambiaste mi quimica." },
      { type: "photo", src: "assets/cami.jpeg", caption: "Lo sexy que estabas en ese vestido" },
      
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
      { type: "note", text: "Abre la siguiente carta →" }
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
