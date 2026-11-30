
export const questions = [
  // =====================================
  // NIVEL 1: PEQUEÑOS EXPLORADORES
  // =====================================

  // Actividad 1: Las primeras cuentas
  {
    id: 1,
    levelId: 1,
    activityId: 1,
    type: "counting",
    text: "¿Cuántas manzanas hay?",
    emoji: "🍎",
    quantity: 3,
    options: [2, 3, 4, 5],
    correctAnswer: 3,
  },
  {
    id: 2,
    levelId: 1,
    activityId: 1,
    type: "counting",
    text: "¿Cuántas mariposas hay?",
    emoji: "🦋",
    quantity: 5,
    options: [2, 3, 5, 4],
    correctAnswer: 5,
  },

  // Actividad 2: Las flores mágicas
  {
    id: 3,
    levelId: 1,
    activityId: 2,
    type: "counting",
    text: "¿Cuántas flores hay?",
    emoji: "🌸",
    quantity: 4,
    options: [2, 4, 3, 5],
    correctAnswer: 4,
  },
  {
    id: 4,
    levelId: 1,
    activityId: 2,
    type: "counting",
    text: "¿Cuántas setas hay?",
    emoji: "🍄",
    quantity: 2,
    options: [1, 3, 2, 4],
    correctAnswer: 2,
  },

  // Actividad 3: Los amigos del bosque
  {
    id: 5,
    levelId: 1,
    activityId: 3,
    type: "counting",
    text: "¿Cuántos conejos hay?",
    emoji: "🐰",
    quantity: 3,
    options: [3, 2, 4, 5],
    correctAnswer: 3,
  },
  {
    id: 6,
    levelId: 1,
    activityId: 3,
    type: "counting",
    text: "¿Cuántas ardillas hay?",
    emoji: "🐿️",
    quantity: 4,
    options: [2, 5, 4, 3],
    correctAnswer: 4,
  },

  // Actividad 4: El camino secreto
  {
    id: 7,
    levelId: 1,
    activityId: 4,
    type: "counting",
    text: "¿Cuántas mariposas hay?",
    emoji: "🦋",
    quantity: 5,
    options: [3, 5, 4, 2],
    correctAnswer: 5,
  },
  {
    id: 8,
    levelId: 1,
    activityId: 4,
    type: "counting",
    text: "¿Cuántas setas hay?",
    emoji: "🍄",
    quantity: 3,
    options: [2, 4, 3, 5],
    correctAnswer: 3,
  },

  // Actividad 5: El tesoro del bosque
  {
    id: 9,
    levelId: 1,
    activityId: 5,
    type: "counting",
    text: "¿Cuántas estrellas hay?",
    emoji: "⭐",
    quantity: 3,
    options: [3, 4, 5, 2],
    correctAnswer: 3,
  },
  {
    id: 10,
    levelId: 1,
    activityId: 5,
    type: "counting",
    text: "¿Cuántas monedas hay?",
    emoji: "🪙",
    quantity: 5,
    options: [4, 3, 5, 2],
    correctAnswer: 5,
  },

  // =====================================
  // NIVEL 2: AVENTUREROS MATEMÁTICOS
  // =====================================

  // Actividad 6: La plaza del pueblo
  {
    id: 11,
    levelId: 2,
    activityId: 6,
    type: "addition",
    text: "En la plaza hay 12 niños y llegan 5 más. ¿Cuántos hay ahora?",
    options: [15, 16, 17, 18],
    correctAnswer: 17,
  },
  {
    id: 12,
    levelId: 2,
    activityId: 6,
    type: "subtraction",
    text: "Había 18 globos y se escapan 6. ¿Cuántos quedan?",
    options: [10, 11, 12, 13],
    correctAnswer: 12,
  },

  // Actividad 7: El mercado divertido
  {
    id: 13,
    levelId: 2,
    activityId: 7,
    type: "addition",
    text: "El osito compra 14 manzanas y 8 peras. ¿Cuántas frutas compra?",
    options: [20, 21, 22, 23],
    correctAnswer: 22,
  },
  {
    id: 14,
    levelId: 2,
    activityId: 7,
    type: "subtraction",
    text: "En una cesta había 25 naranjas y venden 9. ¿Cuántas quedan?",
    options: [14, 15, 16, 17],
    correctAnswer: 16,
  },

  // Actividad 8: El camino de los números
  {
    id: 15,
    levelId: 2,
    activityId: 8,
    type: "multiplication",
    text: "Hay 3 grupos de 4 flores. ¿Cuántas flores hay en total?",
    options: [7, 10, 12, 14],
    correctAnswer: 12,
  },
  {
    id: 16,
    levelId: 2,
    activityId: 8,
    type: "addition",
    text: "El osito camina 15 pasos y después 12 más. ¿Cuántos pasos da?",
    options: [25, 26, 27, 28],
    correctAnswer: 27,
  },

  // Actividad 9: Las casas misteriosas
  {
    id: 17,
    levelId: 2,
    activityId: 9,
    type: "multiplication",
    text: "Hay 4 casas con 3 ventanas cada una. ¿Cuántas ventanas hay?",
    options: [7, 10, 12, 14],
    correctAnswer: 12,
  },
  {
    id: 18,
    levelId: 2,
    activityId: 9,
    type: "subtraction",
    text: "En una casa había 30 libros y prestan 12. ¿Cuántos quedan?",
    options: [16, 17, 18, 19],
    correctAnswer: 18,
  },

  // Actividad 10: El jardín de las operaciones
  {
    id: 19,
    levelId: 2,
    activityId: 10,
    type: "multiplication",
    text: "Hay 5 filas con 2 flores en cada una. ¿Cuántas flores hay?",
    options: [7, 8, 10, 12],
    correctAnswer: 10,
  },
  {
    id: 20,
    levelId: 2,
    activityId: 10,
    type: "division",
    text: "Repartimos 20 flores entre 4 niños. ¿Cuántas recibe cada uno?",
    options: [4, 5, 6, 8],
    correctAnswer: 5,
  },

  // =====================================
  // NIVEL 3: GENIOS MATEMÁTICOS
  // =====================================

  // Actividad 11: La entrada del castillo
  {
    id: 21,
    levelId: 3,
    activityId: 11,
    type: "multiplication",
    text: "El castillo tiene 24 ventanas en cada torre y hay 4 torres. ¿Cuántas ventanas hay?",
    options: [86, 92, 96, 104],
    correctAnswer: 96,
  },
  {
    id: 22,
    levelId: 3,
    activityId: 11,
    type: "division",
    text: "Hay 144 piedras para repartir en 12 caminos iguales. ¿Cuántas piedras van en cada camino?",
    options: [10, 11, 12, 14],
    correctAnswer: 12,
  },

  // Actividad 12: La fuente encantada
  {
    id: 23,
    levelId: 3,
    activityId: 12,
    type: "fractions",
    text: "La fuente está dividida en 4 partes iguales. Si iluminamos 1 parte, ¿qué fracción representa?",
    options: ["1/2", "1/3", "1/4", "3/4"],
    correctAnswer: "1/4",
  },
  {
    id: 24,
    levelId: 3,
    activityId: 12,
    type: "decimals",
    text: "Una piedra mágica mide 2,5 cm y otra 1,5 cm. ¿Cuánto miden juntas?",
    options: ["3 cm", "3,5 cm", "4 cm", "4,5 cm"],
    correctAnswer: "4 cm",
  },

  // Actividad 13: El puente de los retos
  {
    id: 25,
    levelId: 3,
    activityId: 13,
    type: "fractions",
    text: "Un puente tiene 8 partes iguales y se han recorrido 3. ¿Qué fracción falta por recorrer?",
    options: ["3/8", "5/8", "6/8", "1/8"],
    correctAnswer: "5/8",
  },
  {
    id: 26,
    levelId: 3,
    activityId: 13,
    type: "decimals",
    text: "¿Cuánto es 3,75 + 2,25?",
    options: ["5", "5,5", "6", "6,5"],
    correctAnswer: "6",
  },

  // Actividad 14: La sala del trono
  {
    id: 27,
    levelId: 3,
    activityId: 14,
    type: "multiplication",
    text: "En la sala hay 18 filas con 12 asientos cada una. ¿Cuántos asientos hay?",
    options: [206, 216, 226, 236],
    correctAnswer: 216,
  },
  {
    id: 28,
    levelId: 3,
    activityId: 14,
    type: "fractions",
    text: "El rey ha leído 2/5 de un libro. ¿Qué fracción le queda por leer?",
    options: ["1/5", "2/5", "3/5", "4/5"],
    correctAnswer: "3/5",
  },

  // Actividad 15: El tesoro real
  {
    id: 29,
    levelId: 3,
    activityId: 15,
    type: "decimals",
    text: "Una joya cuesta 12,50 monedas y otra 8,75. ¿Cuánto cuestan juntas?",
    options: ["20,25", "21,25", "21,50", "22,25"],
    correctAnswer: "21,25",
  },
  {
    id: 30,
    levelId: 3,
    activityId: 15,
    type: "division",
    text: "El tesoro tiene 360 monedas que se reparten entre 15 cofres. ¿Cuántas monedas van en cada cofre?",
    options: [20, 22, 24, 26],
    correctAnswer: 24,
  },
];
