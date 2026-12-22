/* ============================================================
   COLLAGE — editable
   ------------------------------------------------------------
   Piezas del collage navideño. Mezcla fotos, notas y escritos.
   Cada pieza:
     id, type: 'photo' | 'note' | 'writing'
     title, text, caption, src, tag, date
     x, y, rot, w  -> posición/tamaño en el tablero (%, deg, % ancho)
   Los escritos conectan con "Debajo del Colchón"; las notas son mensajes para ella.
   ============================================================ */

export const collage = [
  {
    id: "nota-importante",
    type: "note",
    tag: "Para ti",
    title: "Lo importante que eres para mí",
    text: "Quise hacerte este rincón porque a veces las palabras se me quedan cortas cuando estoy contigo. Eres importante para mí de una forma tranquila y profunda: en cómo me escuchas, en cómo me haces reír y en cómo conviertes cualquier momento sencillo en algo que quiero guardar.",
    caption: "un mensaje que quería dejarte claro",
    x: 4, y: 4, rot: -2.5, w: 30
  },
  {
    id: "foto-cami",
    type: "photo",
    tag: "Recuerdo",
    title: "Tú",
    src: "assets/cami.jpeg",
    caption: "Una de esas imágenes que me recuerdan lo afortunado que soy de coincidir contigo.",
    text: "Me gusta esta foto porque me devuelve esa sensación de admirarte en silencio. De esas veces en las que te miro y pienso: qué bonito es que estés en mi vida.",
    x: 36, y: 2, rot: 2.2, w: 24,
    fit: "contain",
  },
  {
    id: "escrito-colchon-1",
    type: "writing",
    tag: "Debajo del Colchón",
    title: "Un viaje bonito",
    date: "Noviembre · 29",
    text: "Después de habernos conocido fuera del país por 3 días, nos hizo falta más tiempo para compartir juntos. Como se comentó en una de esas largas noches hablando: \"necesitamos generar recuerdos juntos\". De las cosas que me gustan, esta es una de las más simples y más bonitas: estar junticos haciendo lo que nos gusta.",
    caption: "un escrito que también vive aquí",
    x: 64, y: 6, rot: -1.5, w: 30
  },
  {
    id: "nota-vida",
    type: "note",
    tag: "Mi vida",
    title: "Lo que cambió contigo",
    text: "Contigo aprendí que lo importante no siempre hace ruido. A veces es una conversación que se alarga, un plan improvisado o la calma de saber que estás. Eres importante para mi vida porque le das sentido a los días normales y haces que quiera construir cosas bonitas a tu lado.",
    caption: "lo que siento, sin rodeos",
    x: 8, y: 38, rot: 1.8, w: 28
  },
  {
    id: "foto-sushi",
    type: "photo",
    tag: "Nosotros",
    title: "Nuestra primera cita",
    src: "assets/sushi.jpeg",
    caption: "Sushi, risas y tiempo compartido.",
    text: "Esa noche me gustó por lo fácil que se sintió todo. Entre risas, conversaciones y compañía, descubrí lo bonito que era compartir mi tiempo contigo.",
    x: 38, y: 34, rot: -2.8, w: 23
  },
  {
    id: "nota-navidad",
    type: "note",
    tag: "Navidad",
    title: "Mi deseo de diciembre",
    text: "Este diciembre no quería regalarte solo algo que se envuelve. Quería regalarte algo que te mostrara lo mucho que te valoro. Mi deseo es simple: seguir sumando recuerdos contigo, cuidar lo nuestro y elegirte también en los días pequeños.",
    caption: "debajo del árbol",
    x: 64, y: 40, rot: 2.4, w: 28
  },
  {
    id: "foto-ibague",
    type: "photo",
    tag: "Recuerdo",
    title: "Un fin de semana inolvidable",
    src: "assets/ibague.jpeg",
    caption: "Un recuerdo que se quedó conmigo.",
    text: "Hay momentos que se guardan solos. Este es uno de esos que me recuerda por qué me gusta tanto compartir la vida contigo.",
    x: 6, y: 66, rot: -1.6, w: 24
  },
  {
    id: "escrito-colchon-2",
    type: "writing",
    tag: "Debajo del Colchón",
    title: "Diciembre y tú",
    date: "Diciembre",
    text: "Diciembre llega siempre con prisa, pero este año me quedo con otra cosa: la sensación de que el frío se lleva mejor acompañado. Si guardo algo de este mes, que sea eso: las ganas de volver, de quedarme un rato más y de compartirlo contigo.",
    caption: "un recorte para este árbol",
    x: 34, y: 66, rot: 1.2, w: 28
  },
  {
    id: "nota-cierre",
    type: "note",
    tag: "Siempre",
    title: "Debajo del árbol",
    text: "Debajo del Colchón guardas tus escritos. Debajo de este árbol quería dejarte lo mío: gratitud, cariño y la certeza de que eres una parte muy especial de mi vida.",
    caption: "con amor",
    x: 66, y: 70, rot: -2.2, w: 26
  },
  {
    id: "foto-sbrm",
    type: "photo",
    tag: "Recuerdo",
    title: "Cuando te conocí en la SBRM",
    src: "",
    caption: "donde empezó esta historia",
    text: "Aquí va una foto de ese día. Uno de esos recuerdos que marcan un antes y un después.",
    x: 6, y: 86, rot: -2.1, w: 24
  },
  {
    id: "foto-borrachera",
    type: "photo",
    tag: "Nosotros",
    title: "La primera borrachera juntos",
    src: "",
    caption: "risas que todavía me suenan",
    text: "Espacio para una foto de esa noche. De esas que se recuerdan con una sonrisa.",
    x: 38, y: 84, rot: 1.8, w: 24
  },
  {
    id: "foto-reencuentro-ibague",
    type: "photo",
    tag: "Reencuentro",
    title: "Un hermoso reencuentro en Ibagué",
    src: "",
    caption: "volver a verte siempre se siente bien",
    text: "Aquí va una foto de ese reencuentro. De los momentos que hacen que la espera valga la pena.",
    x: 70, y: 86, rot: -1.4, w: 24
  },
  {
    id: "foto-rumba",
    type: "photo",
    tag: "Nosotros",
    title: "El despertar de una rumba",
    src: "",
    caption: "una noche para guardar",
    text: "Espacio para una foto de esa rumba. De esas noches que se quedan vivas en la memoria.",
    x: 6, y: 104, rot: 2.3, w: 24
  },
  {
    id: "foto-adopcion-cristhian",
    type: "photo",
    tag: "Recuerdo",
    title: "La adopción de Cristhian",
    src: "",
    caption: "un momento nuestro",
    text: "Aquí va una foto de ese día. Un recuerdo que merece su lugar en este collage.",
    x: 38, y: 106, rot: -1.7, w: 24
  },
  {
    id: "foto-trasnocho-premios",
    type: "photo",
    tag: "Nosotros",
    title: "Trasnocho de premios",
    src: "",
    caption: "cansancio feliz",
    text: "Espacio para una foto de ese trasnocho. De los que valen la pena cuando se viven contigo.",
    x: 70, y: 104, rot: 1.5, w: 24
  },
  {
    id: "foto-la-cabana",
    type: "photo",
    tag: "Recuerdo",
    title: "LA CABAÑA",
    src: "",
    caption: "un lugar para recordar",
    text: "Aquí va una foto de la cabaña. Un pedacito de tiempo que quiero guardar contigo.",
    x: 6, y: 122, rot: -2.4, w: 24
  },
  {
    id: "foto-ultimo-tour",
    type: "photo",
    tag: "Nosotros",
    title: "El último tour",
    src: "",
    caption: "un cierre que se sintió grande",
    text: "Espacio para una foto de ese último tour. De esos momentos que se quedan para siempre.",
    x: 38, y: 124, rot: 2.0, w: 24
  },
  {
    id: "foto-triste-despedida",
    type: "photo",
    tag: "Recuerdo",
    title: "Una triste despedida",
    src: "",
    caption: "doler también es querer",
    text: "Aquí va una foto de ese momento. Porque hasta las despedidas dicen lo importante que eres para mí.",
    x: 70, y: 122, rot: -1.3, w: 24
  },
  {
    id: "foto-nuevo-comienzo",
    type: "photo",
    tag: "Nosotros",
    title: "Un nuevo comienzo para construir y vivir juntos",
    src: "",
    caption: "lo que viene, contigo",
    text: "Espacio para una foto de este nuevo comienzo. Lo más bonito es saber que lo queremos construir y vivir juntos.",
    x: 36, y: 142, rot: 1.1, w: 28
  }
];
