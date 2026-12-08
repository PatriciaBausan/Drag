
<template>
  <main class="juego">
    <!-- CABECERA CON PERGAMINO -->
    <header class="cabecera-juego">
      <div class="titulo-principal">
        <h1>¡Aventura matemática!</h1>
        <p>Cuenta, piensa y elige la respuesta correcta.</p>
      </div>
    </header>

    <!-- INFORMACIÓN DEL JUEGO -->
    <div class="informacion">
      <span class="puntos">⭐ {{ puntos }} puntos</span>
      <span class="actividad">
        Actividad {{ numeroActividad }} de {{ nivelActual.activities.length }}
      </span>
    </div>

    <!-- HISTORIA -->
    <section class="historia-superior">
      <StoryCard
        modo="historia"
        :personaje="personaje"
        :nombre-personaje="nivelActual.character"
        :dialogo="dialogo"
        :historia="historia"
      />
    </section>

    <!-- ZONA PRINCIPAL -->
    <section class="zona-juego">
      <div class="columna-preguntas">
        <section class="preguntas">
          <article
            v-for="(pregunta, index) in preguntasActuales"
            :key="pregunta.id"
            class="pregunta"
          >
            <h3>{{ index + 1 }}. {{ pregunta.text }}</h3>

            <!-- DIBUJOS -->
            <div v-if="pregunta.type === 'counting'" class="dibujos">
              <span v-for="numero in pregunta.quantity" :key="numero">
                {{ pregunta.emoji }}
              </span>
            </div>

            <!-- RESPUESTA -->
            <div class="bloque-respuesta">
              <p class="titulo-respuesta">✏️ Tu respuesta</p>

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
              <div class="rotulo-opciones">
                <span>🎯 Elige tu respuesta</span>
              </div>

              <div class="lista-opciones">
                <button
                  v-for="opcion in pregunta.options"
                  :key="opcion"
                  class="boton-madera"
                  draggable="true"
                  :disabled="actividadSuperada"
                  @dragstart="arrastrarRespuesta($event, opcion, index)"
                >
                  {{ opcion }}
                </button>
              </div>
            </div>
          </article>
        </section>
      </div>

      <!-- PERSONAJE -->
      <aside class="columna-personaje">
        <div class="marco-personaje">
          <div class="titulo-escenario">
            {{ actividadActual.name }}
          </div>

          <div class="escenario">
            <StoryCard
              modo="personaje"
              :personaje="personaje"
              :nombre-personaje="nivelActual.character"
              :dialogo="dialogo"
              :historia="historia"
            />
          </div>
        </div>
      </aside>
    </section>

    <!-- ACCIONES -->
    <section class="acciones">
      <button
        class="limpiar"
        @click="limpiarRespuestas"
        :disabled="actividadSuperada"
      >
        <img src="/imagenes/nivel1/repetir.png" alt="Repetir" />
      </button>

      <button
        class="comprobar"
        @click="comprobarRespuestas"
        :disabled="actividadSuperada"
      >
        <img src="/imagenes/nivel1/comprobar.png" alt="Comprobar" />
      </button>
    </section>

    <!-- MENSAJE DE ERROR CENTRADO, SIN IMAGEN -->
    <div
      v-if="mensaje && !actividadSuperada"
      class="superposicion-mensaje"
      @click.self="mensaje = ''"
    >
      <div class="mensaje">
        <p>{{ mensaje }}</p>
        <button @click="mensaje = ''">Entendido</button>
      </div>
    </div>

    <!-- PERGAMINO DE ACTIVIDAD SUPERADA -->
    <div v-if="actividadSuperada" class="superposicion-exito">
      <div class="pergamino-exito">
        <h2>¡Muy bien! ¡Actividad superada!</h2>

        <p>¡Fantástico! ¡Has completado la actividad! 🎉</p>

        <div class="continuar">
          <button @click="siguienteActividad">
            {{
              numeroActividad === nivelActual.activities.length
                ? "Ver resultado final 🏆"
                : "Siguiente actividad →"
            }}
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { levels } from "../data/levels";
import { questions } from "../data/questions";
import { stories } from "../data/stories";
import StoryCard from "../components/StoryCard.vue";

const route = useRoute();
const router = useRouter();

const nivelId = Number(route.query.nivel || 1);

const nivelActual = computed(() => {
  return levels.find((level) => level.id === nivelId) || levels[0];
});

const actividadId = ref(
  Number(route.query.actividad || nivelActual.value.activities[0].id),
);

const actividadActual = computed(() => {
  return (
    nivelActual.value.activities.find(
      (activity) => activity.id === actividadId.value,
    ) || nivelActual.value.activities[0]
  );
});

const preguntasActuales = computed(() => {
  return actividadActual.value.questionIds
    .map((id) => questions.find((question) => question.id === id))
    .filter(Boolean);
});

const historiaActual = computed(() => {
  return stories.find((story) => story.id === actividadActual.value.storyId);
});

const respuestas = ref([]);
const comprobado = ref(false);
const actividadSuperada = ref(false);
const mensaje = ref("");
const puntos = ref(0);

function reiniciarActividad() {
  respuestas.value = preguntasActuales.value.map(() => null);
  comprobado.value = false;
  actividadSuperada.value = false;
  mensaje.value = "";
}

reiniciarActividad();

const personaje = computed(() => nivelActual.value.characterEmoji);
const dialogo = computed(() => historiaActual.value?.dialogue || "");
const historia = computed(() => historiaActual.value?.story || "");

const numeroActividad = computed(() => {
  return (
    nivelActual.value.activities.findIndex(
      (activity) => activity.id === actividadId.value,
    ) + 1
  );
});

function arrastrarRespuesta(event, respuesta, posicion) {
  event.dataTransfer.setData("respuesta", String(respuesta));
  event.dataTransfer.setData("posicion", String(posicion));
}

function soltarRespuesta(event, posicion) {
  if (actividadSuperada.value) return;

  const respuesta = event.dataTransfer.getData("respuesta");
  const posicionOrigen = Number(event.dataTransfer.getData("posicion"));

  if (respuesta === "") return;
  if (posicionOrigen !== posicion) return;

  const pregunta = preguntasActuales.value[posicion];

  const respuestaFinal =
    typeof pregunta.options[0] === "number" ? Number(respuesta) : respuesta;

  respuestas.value[posicion] = respuestaFinal;

  comprobado.value = false;
  mensaje.value = "";
}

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

function comprobarRespuesta(posicion) {
  if (!comprobado.value || respuestas.value[posicion] === null) {
    return "";
  }

  return respuestas.value[posicion] ===
    preguntasActuales.value[posicion].correctAnswer
    ? "correcto"
    : "incorrecto";
}

function limpiarRespuestas() {
  if (actividadSuperada.value) return;

  respuestas.value = preguntasActuales.value.map(() => null);
  comprobado.value = false;
  mensaje.value = "";
}

function siguienteActividad() {
  const indiceActual = nivelActual.value.activities.findIndex(
    (activity) => activity.id === actividadId.value,
  );

  const siguiente = nivelActual.value.activities[indiceActual + 1];

  if (siguiente) {
    actividadId.value = siguiente.id;
    reiniciarActividad();
  } else {
    router.push({
      path: "/resultado",
      query: {
        puntos: String(puntos.value),
        nivel: String(nivelId),
        personaje: nivelActual.value.character,
        emoji: nivelActual.value.characterEmoji,
      },
    });
  }
}
</script>

<style scoped>
/* FONDO GENERAL */
.juego {
  width: 100%;
  min-height: 100vh;
  padding: 25px 4%;
  box-sizing: border-box;
  background-image: url("/imagenes/nivel1/fondo.png");
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  font-family: Arial, sans-serif;
  color: #593416;
  overflow-x: hidden;
}

/* CABECERA CON PERGAMINO */
.cabecera-juego {
  width: 100%;
  max-width: 1000px;
  min-height: 170px;
  margin: 0 auto 15px;
  padding: 35px 8%;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  background-image: url("/imagenes/nivel1/pergamino.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
}

.titulo-principal {
  width: 100%;
  text-align: center;
}

.titulo-principal h1 {
  margin: 0 0 8px;
  color: #166534;
  font-size: clamp(26px, 3vw, 36px);
  text-shadow: 1px 2px 2px #fff3c4;
}

.titulo-principal p {
  margin: 0;
  font-size: 17px;
  font-weight: bold;
  color: #713f12;
  text-align: center;
}

/* INFORMACIÓN DEL JUEGO */
.informacion {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  margin: 10px auto 20px;
}

.informacion span {
  padding: 12px 18px;
  border: 3px solid #a65d25;
  border-radius: 22px;
  background: linear-gradient(#ffe8a6, #e8a94e);
  color: #593416;
  font-weight: bold;
  box-shadow: 0 4px 0 #75421f;
}

/* HISTORIA SUPERIOR */
.historia-superior {
  width: 100%;
  max-width: 1500px;
  margin: 25px auto 35px;
}

.historia-superior :deep(.historia) {
  width: 100%;
  min-height: 180px;
  box-sizing: border-box;
  padding: 135px 7%;
  background-image: url("/imagenes/nivel1/historia.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  border: none;
  border-radius: 0;
  box-shadow: none;
}

.historia-superior :deep(.historia h2) {
  margin: 0 0 10px;
  color: #245c20;
  font-size: 23px;
}

.historia-superior :deep(.historia p) {
  margin: 0;
  color: #593416;
  font-size: 17px;
  line-height: 1.5;
}

/* DISTRIBUCIÓN PRINCIPAL */
.zona-juego {
  width: 100%;
  max-width: 1500px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  gap: 25px;
  align-items: start;
}

/* COLUMNA IZQUIERDA */
.columna-preguntas {
  width: 100%;
  min-width: 0;
}

.preguntas {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 35px;
}

/* PERGAMINO DE CADA PREGUNTA */
.pregunta {
  width: 100%;
  min-width: 0;
  min-height: 370px;
  box-sizing: border-box;
  padding: 80px 9% 45px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  text-align: center;
  background-image: url("/imagenes/nivel1/pergamino.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
  overflow: visible;
  margin-bottom: 15px;
}

.pregunta h3 {
  width: 100%;
  margin: 0 0 20px;
  color: #593416;
  font-size: clamp(18px, 1.8vw, 24px);
  line-height: 1.4;
  font-weight: 900;
  text-align: center;
  text-shadow: 1px 1px 2px #ffe8ad;
  position: relative;
  z-index: 2;
}

/* DIBUJOS */
.dibujos {
  max-width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin: 0 0 22px;
  font-size: clamp(30px, 3.5vw, 45px);
}

/* ZONA DE RESPUESTA */
.bloque-respuesta {
  width: 100%;
  max-width: 600px;
  margin: 5px 0 20px;
  position: relative;
}

.titulo-respuesta {
  position: absolute;
  top: -19px;
  left: 15px;
  margin: 0;
  padding: 4px 12px;
  border-radius: 12px;
  background: #f7d88d;
  color: #633516;
  font-weight: bold;
  z-index: 1;
}

.respuesta {
  width: 100%;
  min-height: 65px;
  padding: 12px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fff0b5;
  border: 4px dashed #e6a51a;
  border-radius: 22px;
  color: #713f12;
  font-size: 21px;
  font-weight: bold;
}

.respuesta.correcto {
  background: #bbf7d0;
  border-color: #16a34a;
  color: #166534;
}

.respuesta.incorrecto {
  background: #fecaca;
  border-color: #dc2626;
  color: #991b1b;
}

/* OPCIONES */
.bloque-opciones {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 5px;
  position: relative;
}

.rotulo-opciones {
  width: min(330px, 90%);
  min-height: 55px;
  padding: 0 15px;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 2;
  background-image: url("/imagenes/nivel1/tablilla.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  color: #593416;
  font-size: clamp(16px, 1.6vw, 21px);
  font-weight: 900;
  text-align: center;
  text-shadow:
    1px 1px 1px #ffe8ad,
    -1px -1px 1px #ffe8ad;
}

/* LOS NÚMEROS SOBRESALEN POR DEBAJO */
.lista-opciones {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  position: relative;
  z-index: 3;
  transform: translateY(30px);
  margin-bottom: -30px;
}

/* NÚMEROS DE MADERA */
.boton-madera {
  width: clamp(58px, 6.5vw, 85px);
  height: clamp(58px, 6.5vw, 85px);
  flex-shrink: 0;
  padding: 0;
  background-color: transparent;
  background-image: url("/imagenes/nivel1/cuadrado-numero.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  border: none;
  color: #593416;
  font-size: clamp(25px, 2.8vw, 35px);
  font-weight: 900;
  text-shadow: 1px 1px 2px #ffe4a3;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: grab;
  user-select: none;
  transition:
    transform 0.2s,
    filter 0.2s;
}

.boton-madera:hover:not(:disabled) {
  transform: translateY(-4px) scale(1.05);
  filter: brightness(1.1);
}

.boton-madera:active {
  cursor: grabbing;
  transform: scale(0.95);
}

.boton-madera:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

/* COLUMNA DERECHA: PERSONAJE */
.columna-personaje {
  width: 100%;
  min-width: 0;
  position: sticky;
  top: 20px;
}

.marco-personaje {
  width: 100%;
  aspect-ratio: 4 / 5;
  min-height: 420px;
  max-height: 680px;
  box-sizing: border-box;
  padding: 15px;
  border: 12px solid #8a4b20;
  border-radius: 28px;
  background: linear-gradient(
    135deg,
    #f8c56d,
    #a85f27 45%,
    #e8a94e 75%,
    #75401d
  );
  box-shadow:
    inset 0 0 0 4px #f9d98b,
    inset 0 0 12px #633516,
    0 8px 0 #593416,
    0 12px 25px #42200670;
  display: flex;
  flex-direction: column;
  position: relative;
}

.titulo-escenario {
  position: relative;
  z-index: 2;
  flex-shrink: 0;
  padding: 12px;
  margin-bottom: 12px;
  border: 4px solid #a65d25;
  border-radius: 18px;
  background: linear-gradient(#fff0b5, #e8b65e);
  color: #245c20;
  font-size: clamp(16px, 1.7vw, 22px);
  font-weight: bold;
  text-align: center;
  box-shadow: 0 4px 0 #75421f;
}

.escenario {
  flex: 1;
  min-height: 0;
  position: relative;
  overflow: hidden;
  border: 7px solid #75421f;
  border-radius: 16px;
  background-image: url("/imagenes/fondos/bosque-juego.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  box-shadow: inset 0 0 15px #422006;
}

/* PERSONAJE DENTRO DEL ESCENARIO */
.escenario :deep(.zona-personaje) {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.escenario :deep(.personaje) {
  width: 100%;
  height: 100%;
  left: 0;
  right: auto;
  bottom: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.escenario :deep(.personaje img) {
  width: 100%;
  height: 90%;
  object-fit: contain;
  object-position: center bottom;
}

/* DIÁLOGO DEL ZORRITO */
.escenario :deep(.nube-dialogo) {
  right: 8px;
  bottom: 45%;
  width: 75%;
  max-width: 320px;
  min-height: auto;
  padding: 18px 22px;
  box-sizing: border-box;
}

.escenario :deep(.nube-dialogo p) {
  font-size: 19px;
  line-height: 1.3;
}

/* BOTONES DE IMAGEN */
.acciones {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
  margin: 25px auto;
}

.acciones button {
  padding: 0;
  background: transparent;
  border: none;
  box-shadow: none;
  cursor: pointer;
  transition: 0.2s;
}

.acciones button img {
  display: block;
  width: 180px;
  height: 75px;
  object-fit: fill;
}

.acciones button:hover:not(:disabled) {
  transform: translateY(-3px);
}

.acciones button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

/* MENSAJE DE ERROR CENTRADO SIN IMAGEN */
.superposicion-mensaje {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  box-sizing: border-box;
  background: rgba(35, 23, 10, 0.45);
  animation: aparecer 0.3s ease;
}

.mensaje {
  width: min(550px, 95%);
  padding: 35px 30px;
  box-sizing: border-box;
  background: linear-gradient(#fff5d9, #f3d9a5);
  border: 4px solid #a65d25;
  border-radius: 22px;
  color: #713f12;
  text-align: center;
  font-size: 20px;
  font-weight: bold;
  box-shadow: 0 8px 25px #42200660;
}

.mensaje p {
  margin: 0;
  line-height: 1.5;
}

.mensaje button {
  margin-top: 22px;
  padding: 12px 28px;
  border: 3px solid #75421f;
  border-radius: 15px;
  background: linear-gradient(#b87943, #75421f);
  color: #fff8df;
  font-size: 17px;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 0 4px 0 #593416;
  transition: 0.2s;
}

.mensaje button:hover {
  transform: translateY(-3px);
  filter: brightness(1.1);
}

/* PERGAMINO DE ÉXITO CENTRADO */
.superposicion-exito {
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  box-sizing: border-box;
  background: rgba(35, 23, 10, 0.55);
  animation: aparecer 0.4s ease;
}

.pergamino-exito {
  width: min(650px, 95%);
  min-height: 350px;
  padding: 100px 70px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  background-image: url("/imagenes/nivel1/pergamino.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;
  color: #593416;
}

.pergamino-exito h2 {
  margin: 0 0 20px;
  color: #245c20;
  font-size: clamp(24px, 4vw, 34px);
  text-shadow: 1px 2px 2px #fff3c4;
}

.pergamino-exito p {
  margin: 0;
  font-size: clamp(16px, 2.5vw, 21px);
  font-weight: bold;
  line-height: 1.5;
}

/* BOTÓN SIGUIENTE ACTIVIDAD EN MARRÓN */
.pergamino-exito .continuar {
  margin-top: 25px;
}

.continuar button {
  padding: 15px 32px;
  border: 3px solid #75421f;
  border-radius: 18px;
  background: linear-gradient(#bd8958, #75421f);
  color: #fff8df;
  font-size: 19px;
  font-weight: bold;
  text-shadow: 1px 2px 2px #593416;
  cursor: pointer;
  box-shadow: 0 6px 0 #593416, 0 10px 20px #79533330;
  transition: 0.2s;
}

.continuar button:hover {
  transform: translateY(-3px);
  filter: brightness(1.1);
}

/* ANIMACIÓN */
@keyframes aparecer {
  from {
    opacity: 0;
    transform: scale(0.9);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* TABLET */
@media (max-width: 900px) {
  .zona-juego {
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
  }

  .columna-personaje {
    position: relative;
    top: auto;
    width: min(100%, 550px);
    margin: 0 auto;
  }

  .marco-personaje {
    aspect-ratio: 1 / 1;
    min-height: 400px;
  }

  .pregunta {
    min-height: 350px;
  }
}

/* MÓVIL */
@media (max-width: 550px) {
  .juego {
    padding: 15px 12px;
  }

  .cabecera-juego {
    min-height: 130px;
    padding: 25px 10%;
  }

  .titulo-principal h1 {
    font-size: 25px;
  }

  .titulo-principal p {
    font-size: 14px;
  }

  .informacion {
    justify-content: center;
  }

  .informacion span {
    padding: 10px 13px;
    font-size: 14px;
  }

  .historia-superior {
    margin: 20px auto;
  }

  .historia-superior :deep(.historia) {
    min-height: 120px;
    padding: 28px 12%;
  }

  .historia-superior :deep(.historia h2) {
    font-size: 19px;
  }

  .historia-superior :deep(.historia p) {
    font-size: 14px;
  }

  .preguntas {
    gap: 30px;
  }

  .pregunta {
    min-height: 340px;
    padding: 80px 12% 40px;
  }

  .pregunta h3 {
    font-size: 18px;
  }

  .dibujos {
    gap: 8px;
    font-size: 32px;
  }

  .respuesta {
    min-height: 55px;
    font-size: 17px;
  }

  .lista-opciones {
    gap: 7px;
    transform: translateY(25px);
    margin-bottom: -25px;
  }

  .boton-madera {
    width: 62px;
    height: 62px;
    font-size: 26px;
  }

  .rotulo-opciones {
    min-height: 45px;
    font-size: 16px;
  }

  .marco-personaje {
    min-height: 340px;
    padding: 9px;
    border-width: 8px;
  }

  .titulo-escenario {
    font-size: 16px;
    padding: 9px;
  }

  .escenario :deep(.nube-dialogo) {
    width: 80%;
    max-width: 280px;
    padding: 14px 18px;
  }

  .escenario :deep(.nube-dialogo p) {
    font-size: 17px;
    line-height: 1.3;
  }

  .acciones {
    gap: 12px;
  }

  .acciones button {
    padding: 0;
  }

  .acciones button img {
    width: 150px;
    height: 65px;
  }

  .mensaje {
    padding: 28px 20px;
    font-size: 17px;
  }

  .mensaje button {
    font-size: 16px;
  }

  .pergamino-exito {
    min-height: 280px;
    padding: 75px 35px;
  }

  .pergamino-exito h2 {
    font-size: 23px;
  }

  .pergamino-exito p {
    font-size: 16px;
  }

  .pergamino-exito .continuar button {
    padding: 12px 20px;
    font-size: 16px;
  }
}
</style>
