
<template>
  <main class="resultado">
    <div class="capa-fondo"></div>

    <div class="contenido">

      <!-- PARTE IZQUIERDA: PERGAMINO -->
      <section class="mensaje">
        <p class="etiqueta">¡AVENTURA COMPLETADA!</p>

        <h1>¡Lo has conseguido!</h1>

        <p class="subtitulo">
          Has superado todos los retos de Numilandia.
        </p>

        <div class="historia">
          <h2>Una nueva aventura comienza...</h2>

          <p>
            ¡Enhorabuena, pequeño explorador!
            Has demostrado que con esfuerzo, paciencia y muchas ganas
            de aprender puedes superar cualquier desafío.
          </p>

          <p>
            Gracias a todos los retos que has completado,
            tu compañero ha evolucionado y ahora está preparado
            para descubrir nuevos mundos de Numilandia.
          </p>

          <p class="frase-final">
            ¡Sigue aprendiendo y viviendo nuevas aventuras!
          </p>
        </div>

        <button class="boton-jugar" @click="volverAJugar">
          ¡Volver a jugar! 
        </button>
      </section>

      <!-- PARTE DERECHA: ZORRO EVOLUCIONADO -->
      <section class="zona-personaje">

        <button
          class="boton-personaje"
          @click="abrirEvolucion"
          aria-label="Ver la evolución del zorro"
        >
          <img
            v-if="!imagenNoDisponible"
            :src="imagenPersonaje"
            alt="Zorro evolucionado"
            class="personaje"
            @error="imagenNoDisponible = true"
          />

          <span v-else class="emoji-personaje">
            {{ emoji }}
          </span>

          <span class="indicacion">
             ¡Haz clic para poder ver mi evolución!
          </span>
        </button>

        <div class="texto-personaje">
          <span>¡Lo hemos conseguido!</span>
          <small>¡Estoy listo para nuevas aventuras!</small>
        </div>

      </section>

    </div>

    <!-- VENTANA EMERGENTE: EVOLUCIÓN DEL ZORRO -->
    <Transition name="modal">
      <div
        v-if="mostrarEvolucion"
        class="fondo-modal"
        @click.self="cerrarEvolucion"
      >
        <div class="ventana-evolucion">

          <button
            class="boton-cerrar"
            @click="cerrarEvolucion"
            aria-label="Cerrar evolución"
          >
            ×
          </button>

          <h2>¡El viaje de nuestro pequeño héroe!</h2>

          <p class="descripcion-evolucion">
            Desde el comienzo de la aventura hasta encontrar el tesoro.
            ¡Mira cuánto ha evolucionado nuestro compañero!
          </p>

          <img
            :src="imagenEvolucion"
            alt="Proceso de evolución del zorro hasta conseguir el tesoro"
            class="imagen-evolucion"
          />

        </div>
      </div>
    </Transition>

  </main>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const nivel = computed(() => Number(route.query.nivel || 1));
const emoji = computed(() => route.query.emoji || "🦊");

const imagenNoDisponible = ref(false);

// Control de la ventana de evolución.
const mostrarEvolucion = ref(false);

function abrirEvolucion() {
  mostrarEvolucion.value = true;
}

function cerrarEvolucion() {
  mostrarEvolucion.value = false;
}

// Imagen del zorro evolucionado según el nivel.
const imagenPersonaje = computed(() => {
  return `/imagenes/nivel${nivel.value}/zorro.png`;
});

// Imagen que muestra todo el proceso de evolución.
const imagenEvolucion = computed(() => {
  return `/imagenes/nivel${nivel.value}/evolucion.png`;
});

// Volver a jugar en el mismo nivel.
function volverAJugar() {
  router.push({
    path: "/juego",
    query: {
      nivel: String(nivel.value)
    }
  });
}
</script>

<style scoped>
.resultado {
  min-height: 100vh;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 35px;

  background-image: url("/imagenes/nivel1/fondo.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  color: #68472f;
  font-family: inherit;
  overflow: hidden;
}

.capa-fondo {
  position: absolute;
  inset: 0;
  background: rgba(255, 248, 235, 0.15);
}

/* DISTRIBUCIÓN GENERAL */
.contenido {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1350px;
  min-height: 650px;

  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 25px;
}

/* PERGAMINO */
.mensaje {
  min-height: 650px;
  padding: 105px 12% 65px;

  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;

  background-image: url("/imagenes/nivel1/pergamino.png");
  background-size: 100% 100%;
  background-position: center;
  background-repeat: no-repeat;

  animation: aparecerPergamino 1s ease both;
}

.etiqueta {
  color: #a87945;
  font-weight: bold;
  letter-spacing: 3px;
  font-size: 14px;
}

h1 {
  margin: 12px 0;
  color: #80552f;
  font-size: clamp(30px, 3vw, 43px);
}

.subtitulo {
  font-size: 17px;
  color: #896d52;
}

.historia {
  margin-top: 20px;
  line-height: 1.7;
  font-size: 15px;
  color: #70543b;
}

.historia h2 {
  color: #95683e;
  font-size: 21px;
  margin-bottom: 12px;
}

.frase-final {
  font-weight: bold;
  color: #a87945;
}

/* BOTÓN */
.boton-jugar {
  padding: 14px 27px;
  margin-top: 25px;
  border: none;
  border-radius: 30px;
  background: #98704b;
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.boton-jugar:hover {
  background: #765235;
  transform: scale(1.06);
}

/* ZORRO EVOLUCIONADO */
.zona-personaje {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 15px;
  animation: aparecerZorro 1.2s ease both;
}

.boton-personaje {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
}

.personaje {
  width: 100%;
  max-width: 530px;
  height: 520px;
  object-fit: contain;

  filter: drop-shadow(0 15px 18px rgba(80, 52, 30, 0.22));

  animation: flotarZorro 3s ease-in-out infinite;
  transition: filter 0.3s, transform 0.3s;
}

.boton-personaje:hover .personaje,
.boton-personaje:focus-visible .personaje {
  filter:
    drop-shadow(0 0 12px rgba(255, 220, 110, 0.9))
    drop-shadow(0 15px 18px rgba(80, 52, 30, 0.22));
  transform: scale(1.06);
}

/* MENSAJE QUE APARECE AL PASAR EL RATÓN */
.indicacion {
  position: absolute;
  bottom: 25px;
  left: 50%;
  transform: translate(-50%, 10px);

  width: max-content;
  max-width: 90%;
  padding: 12px 22px;

  background: rgba(255, 252, 235, 0.96);
  border: 2px solid #e5bd63;
  border-radius: 30px;

  color: #765235;;
  font-size: 15px;
  font-weight: bold;
  text-align: center;

  opacity: 0;
  visibility: hidden;
  pointer-events: none;

  box-shadow: 0 5px 18px rgba(53, 91, 66, 0.2);

  transition:
    opacity 0.3s ease,
    transform 0.3s ease,
    visibility 0.3s ease;
}

.boton-personaje:hover .indicacion,
.boton-personaje:focus-visible .indicacion {
  opacity: 1;
  visibility: visible;
  transform: translate(-50%, 0);
}

/* MENSAJE DEL ZORRO */
.texto-personaje {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 15px 25px;

  background: rgba(255, 252, 245, 0.9);
  border: 2px solid #c9a77d;
  border-radius: 25px;

  color: #80552f;
  text-align: center;

  animation: aparecerMensaje 1.5s ease both;
}

.texto-personaje span {
  font-size: 19px;
  font-weight: bold;
}

.texto-personaje small {
  font-size: 14px;
}

/* MODAL DE EVOLUCIÓN */
.fondo-modal {
  position: fixed;
  inset: 0;
  z-index: 10;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 25px;
  background: rgba(40, 27, 16, 0.78);
  backdrop-filter: blur(5px);
}

.ventana-evolucion {
  position: relative;
  width: 100%;
  max-width: 900px;
  max-height: 90vh;
  overflow-y: auto;

  padding: 35px;
  border: 4px solid #c9a77d;
  border-radius: 25px;

  background: #fff8eb;
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.35);

  text-align: center;
}

.ventana-evolucion h2 {
  margin: 0 35px 10px;
  color: #80552f;
  font-size: clamp(22px, 3vw, 32px);
}

.descripcion-evolucion {
  color: #896d52;
  line-height: 1.6;
  margin-bottom: 20px;
}

.imagen-evolucion {
  display: block;
  width: 100%;
  max-height: 60vh;
  object-fit: contain;
  border-radius: 15px;
}

.boton-cerrar {
  position: absolute;
  top: 12px;
  right: 18px;

  width: 42px;
  height: 42px;
  border: none;
  border-radius: 50%;

  background: #98704b;
  color: white;
  font-size: 30px;
  line-height: 1;
  cursor: pointer;
  transition: 0.3s;
}

.boton-cerrar:hover {
  background: #765235;
  transform: rotate(90deg);
}

/* ANIMACIONES */
@keyframes flotarZorro {
  0%, 100% {
    transform: translateY(0);
  }

  50% {
    transform: translateY(-18px);
  }
}

@keyframes aparecerPergamino {
  from {
    opacity: 0;
    transform: translateX(-35px);
  }

  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes aparecerZorro {
  from {
    opacity: 0;
    transform: translateX(45px) scale(0.9);
  }

  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

@keyframes aparecerMensaje {
  from {
    opacity: 0;
    transform: translateY(15px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* TRANSICIÓN DEL MODAL */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-active .ventana-evolucion,
.modal-leave-active .ventana-evolucion {
  transition: transform 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .ventana-evolucion,
.modal-leave-to .ventana-evolucion {
  transform: scale(0.85);
}

/* MÓVILES */
@media (max-width: 800px) {
  .resultado {
    padding: 15px;
  }

  .contenido {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .mensaje {
    min-height: 600px;
    padding: 85px 12% 55px;
  }

  .zona-personaje {
    padding-bottom: 20px;
  }

  .personaje {
    max-width: 300px;
    height: 320px;
  }

  .emoji-personaje {
    font-size: 150px;
  }

  .indicacion {
    bottom: 10px;
  }

  .ventana-evolucion {
    padding: 45px 15px 25px;
  }

  .fondo-modal {
    padding: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .personaje,
  .emoji-personaje {
    animation: none;
  }
}
</style>
