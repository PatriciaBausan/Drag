<template>
  <main class="juego">
    <header class="cabecera-juego">
      <div>
        <h1>¡Aventura matemática!</h1>
        <p>{{ nivelActual.description }}</p>
      </div>

      <div class="informacion">
        <span>⭐ {{ puntos }} puntos</span>
        <span>
          Actividad {{ numeroActividad }} de
          {{ nivelActual.activities.length }}
        </span>
      </div>
    </header>

    <ProgressBar
      :actual="numeroActividad"
      :total="nivelActual.activities.length"
    />

    <!-- HISTORIA ARRIBA DE LAS DOS COLUMNAS -->
    <div class="historia-superior">
      <StoryCard
        modo="historia"
        :personaje="personaje"
        :nombre-personaje="nivelActual.character"
        :dialogo="dialogo"
        :historia="historia"
      />
    </div>

    <!-- ZONA PRINCIPAL DEL JUEGO -->
    <section class="zona-juego">
      <!-- COLUMNA IZQUIERDA: PREGUNTAS -->
      <aside class="columna-izquierda">
        <div class="preguntas">
          <article
            v-for="(pregunta, index) in preguntasActuales"
            :key="pregunta.id"
            class="pregunta"
          >
            <!-- ENUNCIADO -->
            <h3>{{ index + 1 }}. {{ pregunta.text }}</h3>

            <!-- ELEMENTOS PARA CONTAR -->
            <div v-if="pregunta.type === 'counting'" class="dibujos">
              <span v-for="numero in pregunta.quantity" :key="numero">
                {{ pregunta.emoji }}
              </span>
            </div>

            <!-- ZONA DE RESPUESTA -->
            <div class="bloque-respuesta">
              <p class="titulo-respuesta">📝 Tu respuesta</p>

              <div
                class="respuesta"
                :class="comprobarRespuesta(index)"
                @dragover.prevent
                @drop.prevent="soltarRespuesta($event, index)"
              >
                {{
                  respuestas[index] === null
                    ? "Arrastra aquí"
                    : respuestas[index]
                }}
              </div>
            </div>

            <!-- OPCIONES -->
            <div class="bloque-opciones">
              <p class="titulo-opciones">🎯 Elige tu respuesta</p>

              <div class="lista-opciones">
                <button
                  v-for="opcion in pregunta.options"
                  :key="opcion"
                  draggable="true"
                  :disabled="actividadSuperada"
                  @dragstart="arrastrarRespuesta($event, opcion, index)"
                >
                  {{ opcion }}
                </button>
              </div>
            </div>
          </article>
        </div>
      </aside>

      <!-- COLUMNA DERECHA: ESCENARIO -->
      <section class="columna-derecha">
        <section
          class="escenario"
          :style="{
            backgroundImage: `url('${actividadActual.image}')`,
          }"
        >
          <div class="titulo-escenario">
            <h2>{{ actividadActual.name }}</h2>
          </div>

          <!-- PERSONAJE SUPERPUESTO -->
          <StoryCard
            modo="personaje"
            :personaje="personaje"
            :nombre-personaje="nivelActual.character"
            :dialogo="dialogo"
            :historia="historia"
          />
        </section>
      </section>
    </section>

    <!-- INSTRUCCIONES -->
    <p class="instruccion">Arrastra cada opción hasta su zona de respuesta.</p>

    <!-- ACCIONES -->
    <section class="acciones">
      <button
        class="limpiar"
        @click="limpiarRespuestas"
        :disabled="actividadSuperada"
      >
        Limpiar
      </button>

      <button
        class="comprobar"
        @click="comprobarRespuestas"
        :disabled="actividadSuperada"
      >
        Comprobar
      </button>
    </section>

    <!-- MENSAJE -->
    <div v-if="mensaje" class="mensaje" :class="{ exito: actividadSuperada }">
      <h2 v-if="actividadSuperada">¡Muy bien! ¡Actividad superada!</h2>

      <p>{{ mensaje }}</p>

      <div v-if="actividadSuperada" class="celebracion">
        Tu {{ personaje }} ha encontrado el tesoro que tanto estabas buscando
      </div>

      <div v-if="actividadSuperada" class="continuar">
        <button @click="siguienteActividad">Siguiente actividad →</button>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRoute } from "vue-router";

import { levels } from "../data/levels";
import { questions } from "../data/questions";
import { stories } from "../data/stories";

import StoryCard from "../components/StoryCard.vue";
import ProgressBar from "../components/ProgressBar.vue";

// Obtenemos los datos de la URL
const route = useRoute();

const nivelId = Number(route.query.nivel || 1);

// Buscamos el nivel seleccionado
const nivelActual = computed(() => {
  return levels.find((level) => level.id === nivelId) || levels[0];
});

// Actividad inicial
const actividadId = ref(
  Number(route.query.actividad || nivelActual.value.activities[0].id),
);

// Buscamos la actividad actual
const actividadActual = computed(() => {
  return (
    nivelActual.value.activities.find(
      (activity) => activity.id === actividadId.value,
    ) || nivelActual.value.activities[0]
  );
});

// Buscamos las preguntas de la actividad
const preguntasActuales = computed(() => {
  return actividadActual.value.questionIds
    .map((id) => questions.find((question) => question.id === id))
    .filter(Boolean);
});

// Buscamos la historia de la actividad
const historiaActual = computed(() => {
  return stories.find((story) => story.id === actividadActual.value.storyId);
});

// Respuestas
const respuestas = ref([]);

// Estado de la comprobación
const comprobado = ref(false);
const actividadSuperada = ref(false);
const mensaje = ref("");

// Puntos
const puntos = ref(0);

// Inicializamos las respuestas
function reiniciarActividad() {
  respuestas.value = preguntasActuales.value.map(() => null);
  comprobado.value = false;
  actividadSuperada.value = false;
  mensaje.value = "";
}

// Reiniciamos al comenzar
reiniciarActividad();

// Personaje
const personaje = computed(() => nivelActual.value.characterEmoji);

// Diálogo
const dialogo = computed(() => historiaActual.value?.dialogue || "");

// Historia
const historia = computed(() => historiaActual.value?.story || "");

// Número de actividad
const numeroActividad = computed(() => {
  return (
    nivelActual.value.activities.findIndex(
      (activity) => activity.id === actividadId.value,
    ) + 1
  );
});

// Arrastrar una respuesta
function arrastrarRespuesta(event, respuesta, posicion) {
  event.dataTransfer.setData("respuesta", String(respuesta));
  event.dataTransfer.setData("posicion", String(posicion));
}

// Soltar una respuesta
function soltarRespuesta(event, posicion) {
  if (actividadSuperada.value) return;

  const respuesta = event.dataTransfer.getData("respuesta");
  const posicionOrigen = Number(event.dataTransfer.getData("posicion"));

  if (respuesta === "") return;

  // Evitamos colocar opciones de otra pregunta
  if (posicionOrigen !== posicion) return;

  const pregunta = preguntasActuales.value[posicion];

  const respuestaFinal =
    typeof pregunta.options[0] === "number" ? Number(respuesta) : respuesta;

  respuestas.value[posicion] = respuestaFinal;

  comprobado.value = false;
  mensaje.value = "";
}

// Comprobar respuestas
function comprobarRespuestas() {
  if (respuestas.value.some((respuesta) => respuesta === null)) {
    mensaje.value = "¡Completa todas las respuestas antes de continuar!";
    comprobado.value = false;
    return;
  }

  comprobado.value = true;

  const todasCorrectas = preguntasActuales.value.every(
    (pregunta, index) => respuestas.value[index] === pregunta.correctAnswer,
  );

  if (todasCorrectas) {
    actividadSuperada.value = true;
    puntos.value += preguntasActuales.value.length * 10;
    mensaje.value = "¡Fantástico! ¡Has completado la actividad! 🎉";
  } else {
    mensaje.value =
      "¡Casi lo consigues! Revisa las respuestas e inténtalo de nuevo.";
  }
}

// Comprobar si una respuesta es correcta o incorrecta
function comprobarRespuesta(posicion) {
  if (!comprobado.value || respuestas.value[posicion] === null) {
    return "";
  }

  return respuestas.value[posicion] ===
    preguntasActuales.value[posicion].correctAnswer
    ? "correcto"
    : "incorrecto";
}

// Limpiar respuestas
function limpiarRespuestas() {
  if (actividadSuperada.value) return;

  respuestas.value = preguntasActuales.value.map(() => null);
  comprobado.value = false;
  mensaje.value = "";
}

// Siguiente actividad
function siguienteActividad() {
  const indiceActual = nivelActual.value.activities.findIndex(
    (activity) => activity.id === actividadId.value,
  );

  const siguiente = nivelActual.value.activities[indiceActual + 1];

  if (siguiente) {
    actividadId.value = siguiente.id;
    reiniciarActividad();
  } else {
    mensaje.value = "¡Enhorabuena! ¡Has completado este nivel! 🏆";
  }
}
</script>

<style scoped>
/* FONDO GENERAL */
.juego {
  min-height: 100vh;
  padding: 30px;
  background: linear-gradient(135deg, #ecfccb, #dcfce7, #dbeafe);
  font-family: Arial, sans-serif;
  color: #334155;
}

/* CABECERA */
.cabecera-juego {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  max-width: 1400px;
  margin: 0 auto 20px;
}

.cabecera-juego h1 {
  color: #166534;
  font-size: 32px;
  margin-bottom: 8px;
}

.cabecera-juego p {
  margin: 0;
  color: #64748b;
}

.informacion {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.informacion span {
  background: white;
  padding: 12px 18px;
  border-radius: 20px;
  font-weight: bold;
  box-shadow: 0 4px 10px #00000010;
}

/* HISTORIA ARRIBA DE LAS DOS COLUMNAS */
.historia-superior {
  max-width: 1400px;
  width: 100%;
  margin: 25px auto 30px;
}

/* HISTORIA SIN CAJITA */
.historia-superior :deep(.historia) {
  width: 100%;
  margin: 0;
  padding: 0;
  background: transparent;
  border: none;
  border-radius: 0;
  box-shadow: none;
  text-align: left;
}

/* DISTRIBUCIÓN PRINCIPAL */
.zona-juego {
  max-width: 1400px;
  margin: 25px auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 25px;
  align-items: start;
}

/* COLUMNA IZQUIERDA */
.columna-izquierda {
  display: flex;
  flex-direction: column;
  gap: 20px;
  min-width: 0;
}

/* PREGUNTAS */
.preguntas {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 0;
  width: 100%;
}

/* CADA PREGUNTA EN SU PROPIA CAJITA */
.pregunta {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  padding: 25px;
  background: white;
  border: 2px solid #bbf7d0;
  border-radius: 20px;
  box-shadow: 0 5px 15px #00000010;
  box-sizing: border-box;
}

.pregunta h3 {
  margin: 0 0 18px;
  color: #166534;
  font-size: 18px;
  line-height: 1.5;
}

/* DIBUJOS */
.dibujos {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  width: 100%;
  gap: 10px;
  margin-bottom: 20px;
  font-size: 35px;
}

/* BLOQUE DE RESPUESTA */
.bloque-respuesta {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
  margin-bottom: 20px;
}

.titulo-respuesta,
.titulo-opciones {
  margin: 0 0 10px;
  color: #166534;
  font-size: 15px;
  font-weight: bold;
}

/* ZONA PARA ARRASTRAR */
.respuesta {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  max-width: 300px;
  min-height: 55px;
  padding: 10px;
  box-sizing: border-box;
  background: #fef3c7;
  border: 2px dashed #eab308;
  border-radius: 14px;
  color: #92400e;
  font-size: 18px;
  font-weight: bold;
  text-align: center;
  transition: 0.3s;
}

.respuesta.correcto {
  background: #bbf7d0;
  border: 2px solid #16a34a;
  color: #166534;
}

.respuesta.incorrecto {
  background: #fecaca;
  border: 2px solid #dc2626;
  color: #991b1b;
}

/* BLOQUE DE OPCIONES */
.bloque-opciones {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
}

.lista-opciones {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.lista-opciones button {
  min-width: 65px;
  min-height: 48px;
  padding: 10px 18px;
  border: 2px solid #bfdbfe;
  border-radius: 14px;
  background: #dbeafe;
  color: #1e40af;
  font-size: 20px;
  font-weight: bold;
  cursor: grab;
  user-select: none;
  transition: 0.3s;
}

.lista-opciones button:hover:not(:disabled) {
  background: #bfdbfe;
  transform: scale(1.03);
}

.lista-opciones button:active {
  cursor: grabbing;
}

.lista-opciones button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* COLUMNA DERECHA */
.columna-derecha {
  min-width: 0;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

/* ESCENARIO */
.escenario {
  position: relative;
  width: 100%;
  min-height: 620px;
  padding: 20px;
  border-radius: 25px;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  box-shadow: 0 8px 20px #00000020;
  overflow: visible;
  box-sizing: border-box;
}

/* TÍTULO DEL ESCENARIO */
.titulo-escenario {
  position: relative;
  z-index: 2;
  width: 55%;
  margin: 0 auto;
  padding: 15px;
  border-radius: 18px;
  background: #ffffffdf;
  text-align: center;
  box-shadow: 0 4px 12px #00000015;
}

.titulo-escenario h2 {
  margin: 0;
  color: #166534;
}

/* INSTRUCCIONES */
.instruccion {
  color: #64748b;
  font-weight: bold;
  margin: 20px auto;
  text-align: center;
}

/* BOTONES DE ACCIÓN */
.acciones {
  display: flex;
  justify-content: center;
  gap: 15px;
  margin: 20px auto;
}

.acciones button {
  padding: 14px 30px;
  border: none;
  border-radius: 20px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.limpiar {
  background: #e2e8f0;
  color: #334155;
}

.limpiar:hover:not(:disabled) {
  background: #cbd5e1;
}

.comprobar {
  background: #22c55e;
  color: white;
}

.comprobar:hover:not(:disabled) {
  background: #16a34a;
  transform: scale(1.05);
}

.acciones button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

/* MENSAJES */
.mensaje {
  max-width: 850px;
  margin: 20px auto;
  padding: 15px;
  background: white;
  border-radius: 15px;
  text-align: center;
  font-size: 18px;
  font-weight: bold;
  color: #dc2626;
}

.mensaje.exito {
  background: #dcfce7;
  border: 2px solid #22c55e;
  color: #166534;
  padding: 25px;
  animation: aparecer 0.5s ease;
  font-size: 20px;
}

.mensaje h2 {
  margin-top: 0;
  font-size: 40px;
}

.celebracion {
  font-size: 16px;
  margin-top: 15px;
}

/* BOTÓN SIGUIENTE ACTIVIDAD */
.continuar {
  margin-top: 20px;
}

.continuar button {
  padding: 14px 25px;
  border: none;
  border-radius: 20px;
  background: #16a34a;
  color: white;
  font-size: 17px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.continuar button:hover {
  background: #15803d;
  transform: scale(1.05);
}

/* ANIMACIÓN */
@keyframes aparecer {
  from {
    opacity: 0;
    transform: scale(0.8);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .zona-juego {
    grid-template-columns: 1fr;
  }

  .escenario {
    min-height: 450px;
  }

  .personaje {
    max-width: 500px;
  }
}

@media (max-width: 600px) {
  .juego {
    padding: 15px;
  }

  .cabecera-juego {
    flex-direction: column;
    text-align: center;
  }

  .cabecera-juego h1 {
    font-size: 26px;
  }

  .informacion {
    justify-content: center;
  }

  .pregunta {
    padding: 18px;
  }

  .escenario {
    min-height: 350px;
  }

  .titulo-escenario {
    width: 65%;
  }

  .acciones {
    flex-wrap: wrap;
  }
}
</style>
