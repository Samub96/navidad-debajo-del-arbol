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
    text: "Quise hacerte este collage porque a veces las palabras se me quedan cortas cuando estoy contigo. Eres importante para mí de una forma tranquila y profunda: en cómo me escuchas, en cómo me haces reír y en cómo conviertes cualquier momento sencillo en algo que quiero guardar, me siento comodo a tu lado.",
    caption: "un mensaje que quería dejarte claro",
    x: 3, y: 2, rot: -2.5, w: 30
  },
  {
    id: "foto-cami",
    type: "photo",
    tag: "Recuerdo",
    title: "Tú",
    src: "assets/cami.jpeg",
    caption: "Una de esas imágenes que me recuerdan lo afortunado que soy de coincidir contigo, aun recuerdo lo bella que estabas en ese momento.",
    text: "Me gusta esta foto porque me devuelve esa sensación de admirarte en silencio. De esas veces en las que te miro y pienso: qué bonito y agradecido es tenerte en mi vida.",
    x: 36, y: 1, rot: 2.2, w: 24,
    fit: "contain",
  },
  {
    id: "nota-viaje",
    type: "writing",
    tag: "Cronicas del viajero",
    title: "Un viaje bonito",
    text: "Después de habernos conocido fuera del país por 3 días, nos hizo falta más tiempo para compartir juntos. Como se comentó en una de esas largas noches hablando: \"necesitamos generar recuerdos juntos\". De las cosas que me gustan, esta es una de las más simples y más bonitas: estar junticos haciendo lo que nos gusta.",
    caption: "un escrito que también vive aquí",
    x: 66, y: 3, rot: -1.5, w: 30
  },
  {
    id: "nota-vida",
    type: "note",
    tag: "Mi vida",
    title: "Lo que cambió contigo",
    text: "Contigo aprendí que lo importante no siempre hace ruido. A veces es una conversación que se alarga, un plan improvisado o la calma de saber que estás. Eres importante para mi vida porque le das sentido a los días normales y haces que quiera construir cosas bonitas a tu lado.",
    caption: "Cambiaste la quimica de mi cabeza",
    x: 5, y: 24, rot: 1.8, w: 28
  },
     

  {
    id: "nota-conexion",
    type: "note",
    tag: "Nuestra conexión",
    title: "Entre millones de conexiones, siempre elegiría la nuestra",
    text: "Me acuerdo de que apenas llevábamos una semana de conocernos y yo ya estaba pensando en cómo demostrarte todo ese cariño que empezaba a sentir por vos. Quería encontrar alguna manera de estar cerquita, incluso con toda esa distancia de por medio.Por eso me hacía tanta ilusión verte avanzar por cada stage, ver tu carita de alegría cada vez que resolvías un puzzle y sentir que estaba compartiendo ese ratito con vos, aunque fuera desde lejos. No sé cómo explicarlo, pero verte disfrutar cada reto me hacía sentir demasiado feliz, como si cada nivel que pasabas también fuera un pequeño logro mío.",
    caption: "Tu frase: Desbloqueaste mi lado detallista",
    x: 12, y: 35, rot: 1.5, w: 28
  },

  {
    id: "foto-sushi",
    type: "photo",
    tag: "Nosotros",
    title: "Nuestra primera cita",
    src: "assets/sushi.jpeg",
    caption: "Sushi, risas y tiempo compartido.",
    text: "Esa noche me gustó por que compartimos nuestra \"primera cita\" pidiendo cada uno un sushi. Entre risas, conversaciones, compañía, e IEEE descubrí lo bonito que era compartir mi tiempo contigo.",
    x: 37, y: 22, rot: -2.8, w: 24
  },
  {
    id: "nota-navidad",
    type: "note",
    tag: "Navidad",
    title: "Mi deseo de diciembre",
    text: "Este diciembre no quería regalarte solo algo que se envuelve. Quería regalarte algo que te mostrara lo mucho que te valoro. Mi deseo es simple: seguir sumando recuerdos contigo, cuidar lo nuestro y cada dia crecer juntos, construyendo nuestra historia .",
    caption: "debajo del árbol",
    x: 66, y: 25, rot: 2.4, w: 28
  },
  {
    id: "foto-ibague",
    type: "photo",
    tag: "Recuerdo",
    title: "Un fin de semana inolvidable",
    src: "assets/ibague.jpeg",
    caption: "Un recuerdo que se quedó conmigo.",
    text: "Tantas expectativas de volver a verte, cada noche interminable hablando, para luego hacer realidad todo, volver a ver esa carita que tanto me gusta.",
    x: 4, y: 46, rot: -1.6, w: 24
  },
  {
    id: "escrito-colchon-2",
    type: "writing",
    tag: "Debajo del Colchón",
    title: "Diciembre contigo",
    date: "Diciembre",
    text: "  Diciembre siempre llega con prisa, pero este año quiero quedarme con algo distinto:  la sensación de que hasta el calor  se vuelve más amable cuando estoy contigo. Si algo quiero guardar de este mes,  que sean esos pequeños momentos,  las ganas de volver a verte,  de quedarme cinco minutos más  y de encontrar cualquier excusa  para seguir compartiendo contigo. Porque, entre tantas cosas que trae diciembre,  descubrí que hay momentos  que uno no quisiera terminar.",
    caption: "un recorte para este árbol",
    x: 35, y: 46, rot: 1.2, w: 28
  },
  {
    id: "nota-cierre",
    type: "photo",
    tag: "Siempre",
    src: "assets/sesi.jpeg",
    title: "Lo hermosa que eres",
    text: "Lo hermosa que eres, cada momento a tu lado se convierte en un recuerdo valioso.",
    caption: "con amor",
    x: 67, y: 48, rot: -2.2, w: 27
  },
  {
    id: "foto-sbrm",
    type: "photo",
    tag: "Recuerdo",
    title: "Cuando te conocí en la SBRM",
    src: "assets/sbrm.jpeg",
    caption: "donde empezó esta historia",
    text: "Aquí va una foto de ese día. Uno de esos recuerdos que marcan un antes y un después.",
    x: 4, y: 68, rot: -2.1, w: 24
  },
  {
    id: "foto-borrachera",
    type: "note",
    tag: "Nosotros",
    title: "La primera borrachera juntos",
    
    caption: "risas que todavía me suenan",
    text: "Esa noche que en la cabaña que aun recuerdo aproximadamente el 40% de lo que pasó, pero que se quedó grabada en mi memoria y en un video que incluso no supero la muñequera que me diste.",
    x: 37, y: 67, rot: 1.8, w: 24
  },
  {
    id: "foto-reencuentro-ibague",
    type: "photo",
    tag: "Reencuentro",
    title: "Un hermoso reencuentro en Ibagué",
    src: "assets/noche.jpeg",
    caption: "volver a verte siempre se siente bien",
    text: "Aquí va una foto de ese reencuentro. De los momentos que hacen que la espera valga la pena.",
    x: 69, y: 68, rot: -1.4, w: 24
  },
  {
    id: "foto-rumba",
    type: "photo",
    tag: "Nosotros",
    title: "El despertar de una rumba",
    src: "assets/rumbita.jpeg",
    caption: "una noche para guardar",
    text: "Espacio para una foto de esa rumba. De esas noches que se quedan vivas en la memoria.",
    x: 4, y: 88, rot: 2.3, w: 24
  },
  {
    id: "foto-adopcion-cristhian",
    type: "photo",
    tag: "Recuerdo",
    title: "La adopción de Cristhian",
    src: "assets/cristian.jpeg",
    caption: "un momento nuestro",
    text: "Aquí va una foto de ese día. Un recuerdo que merece su lugar en este collage.",
    x: 37, y: 89, rot: -1.7, w: 24
  },
  {
    id: "foto-trasnocho-premios",
    type: "photo",
    tag: "Nosotros",
    title: "Trasnocho de premios",
    src: "assets/premios.jpeg",
    caption: "cansancio feliz",
    text: "Espacio para una foto de ese trasnocho. De los que valen la pena cuando se viven contigo.",
    x: 69, y: 88, rot: 1.5, w: 24
  },
  {
    id: "foto-la-cabana",
    type: "photo",
    tag: "Recuerdo",
    title: "LA CABAÑA",
    src: "assets/cabana.jpeg",
    caption: "un lugar para recordar",
    text: "Aquí va una foto de la cabaña. Un pedacito de tiempo que quiero guardar contigo.",
    x: 4, y: 108, rot: -2.4, w: 24
  },
  {
    id: "foto-ultimo-tour",
    type: "photo",
    tag: "Nosotros",
    title: "El último tour",
    src: "assets/puerto.jpeg",
    caption: "un cierre que se sintió grande",
    text: "Espacio para una foto de ese último tour. De esos momentos que se quedan para siempre.",
    x: 37, y: 109, rot: 2.0, w: 24
  },
  {
    id: "foto-triste-despedida",
    type: "photo",
    tag: "Recuerdo",
    title: "Una triste despedida",
    src: "assets/mirador.jpeg",
    caption: "doler también es querer",
    text: "Aquí va una foto de ese momento. Porque hasta las despedidas dicen lo importante que eres para mí.",
    x: 69, y: 108, rot: -1.3, w: 24
  },
  {
    id: "foto-nuevo-comienzo",
    type: "note",
    tag: "Nosotros",
    title: "Un nuevo comienzo para construir y vivir juntos",
   
    caption: "lo que viene, contigo",
    text: "Espacio para una foto de este nuevo comienzo. Lo más bonito es saber que lo queremos construir y vivir juntos.",
    x: 35, y: 130, rot: 1.1, w: 28
  }
];
