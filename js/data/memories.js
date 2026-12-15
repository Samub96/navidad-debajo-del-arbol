/* ============================================================
   RECUERDOS DEL ÁRBOL — editable
   ------------------------------------------------------------
   Cada adorno:
     id      -> identificador único
     x, y    -> posición sobre el árbol en % (0-100)
     color   -> color del adorno (#713D43, #52665A, #C6A56A...)
     title   -> nombre corto del recuerdo
     date    -> fecha (usa "[fecha]" mientras la completas)
     photo   -> ruta de imagen, p. ej. "assets/memories/nombre.jpg"
                deja "" para mostrar el placeholder elegante
     caption -> pie de foto opcional
     dedication -> frase manuscrita
     anecdote   -> anécdota breve

   Para añadir un recuerdo, copia un objeto y cambia sus valores.
   Las luces y los adornos se generan solos a partir de este archivo.
   ============================================================ */

export const memories = [
  {
    id: "recuerdo-01",
    x: 50,
    y: 17,
    color: "#C6A56A",
    title: "El principio de todo",
    date: "[fecha]",
    photo: "",
    caption: "La foto que aún no tiene nombre.",
    dedication: "donde empezó la costumbre",
    anecdote: "Aquí irá una anécdota breve. Algo que solo vosotros dos entendáis, contado en dos o tres frases."
  },
  {
    id: "recuerdo-02",
    x: 37,
    y: 32,
    color: "#713D43",
    title: "Una tarde que se alargó",
    date: "[fecha]",
    photo: "",
    caption: "Sustituye el placeholder por una fotografía real.",
    dedication: "cinco minutos más, decíamos",
    anecdote: "Escribe aquí lo que pasó. No hace falta que sea un gran acontecimiento: a veces basta con una conversación."
  },
  {
    id: "recuerdo-03",
    x: 63,
    y: 33,
    color: "#52665A",
    title: "La canción de vuelta",
    date: "[fecha]",
    photo: "",
    caption: "Otra imagen por elegir.",
    dedication: "la que sonaba al volver",
    anecdote: "Un trayecto, una canción y una conversación que no tenía prisa por terminar."
  },
  {
    id: "recuerdo-04",
    x: 28,
    y: 51,
    color: "#C6A56A",
    title: "Diciembre pasado",
    date: "[fecha]",
    photo: "",
    caption: "Aquí guardo una foto de la Navidad pasada.",
    dedication: "las luces, la mesa, tú",
    anecdote: "Cuenta aquí cómo fue aquel diciembre. Qué se hizo, qué se dijo y qué se quedó."
  },
  {
    id: "recuerdo-05",
    x: 72,
    y: 53,
    color: "#713D43",
    title: "Un sitio al que volver",
    date: "[fecha]",
    photo: "",
    caption: "El lugar merece su propia fotografía.",
    dedication: "el nuestro, aunque no esté en el mapa",
    anecdote: "Describe ese lugar con tres detalles. Los que se recuerdan siempre son los pequeños."
  },
  {
    id: "recuerdo-06",
    x: 38,
    y: 70,
    color: "#52665A",
    title: "Cosas sin fotografía",
    date: "[fecha]",
    photo: "",
    caption: "Algunos recuerdos no tienen foto. Y está bien.",
    dedication: "se quedaron en la conversación",
    anecdote: "Este recuerdo no necesita imagen. Escribe solo lo que pasó y déjalo así."
  },
  {
    id: "recuerdo-07",
    x: 62,
    y: 72,
    color: "#C6A56A",
    title: "Lo que viene",
    date: "[por escribir]",
    photo: "",
    caption: "El sitio de este adorno está reservado para el futuro.",
    dedication: "todavía nos queda tanto",
    anecdote: "Deja este espacio abierto para el próximo recuerdo. O bórralo cuando llegue el momento."
  }
];
