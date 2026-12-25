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
  teaser: "Las que se quedaron dando vueltas en mi cabeza y que hoy, por fin, encuentran dónde quedarse.",
  blocks: [
    {
      type: "paragraph",
      text: "Hay cosas que uno piensa mil veces, ensaya mientras camina, mientras se baña o antes de dormir, pero que cuando llega el momento de decirlas simplemente no salen. A veces por pena, otras porque no encuentra uno cómo explicarlas. Así que quise dejarte este rinconcito para esas palabras que todavía tengo guardadas."
    },
    {
      type: "quote",
      text: "Básicamente ya sabes lo que siento por ti, pero eso no quita que me encante recordártelo."
    },
    {
      type: "paragraph",
      text: "No sé si todavía haya muchas cosas que no sepas de lo que siento por vos. Creo que he sido bastante transparente con eso, y es que, ¿cómo no serlo? Ha sido tan bonito coincidir contigo, conocerte de a poquitos, descubrir tus ocurrencias, tus bailes, tus gestos y todas esas cositas que te hacen ser Cami.\n\nPero hay algo que quizás no te he dicho con suficiente claridad: me hace mucha ilusión imaginar todo lo que todavía podríamos vivir juntos. Me emociona pensar en conocer lugares nuevos, compartir domingos sin ningún plan, salir a comer cualquier bobadita, acompañarte en tus días buenos y también estar ahí cuando las cosas no salgan tan bonito.\n\nY  si algún día la vida nos pone frente a la oportunidad de empezar una aventura en otro lugar, de hacer maletas y construir una nueva historia, me encantaría que fuera de tu mano. No porque quiera dejar de lado lo que soy, sino porque me parece una aventura muy bonita la posibilidad de descubrir el mundo a tu lado.\n\nNo tengo ni idea de qué nos tenga preparado la vida, tampoco quiero adelantarme a escribir capítulos que todavía no llegan. Pero sí quiero que sepas que me ilusiona pensarlos, que me gusta imaginarte en mis planes y que, si algo quisiera pedirle al tiempo, sería que nos regale muchos más momentos para seguir conociéndonos, queriéndonos y compartiendo esta locura tan bonita de coincidir."
    },
    {
      type: "note",
      text: "Y todavía tengo muchas cositas más por decirte →"
    }
  ]
},
  
  {
    id: "canciones",
    number: "02",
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
    id: "planes",
    number: "03",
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
