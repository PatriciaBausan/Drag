
<template>
  <main class="resultado">
    <div class="capa-fondo"></div>

    <div class="contenido">
      <!-- PARTE IZQUIERDA: MENSAJE -->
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

        <div class="puntuacion">
          <span class="texto-puntos">Tu puntuación final</span>
          <strong>{{ puntos }}</strong>
          <span class="unidad">puntos</span>
        </div>

        <button class="boton-jugar" @click="volverAJugar">
          ¡Volver a jugar! 🦊
        </button>
      </section>

      <!-- PARTE DERECHA: ZORRO EVOLUCIONADO -->
      <section class="zona-personaje">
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

        <div class="texto-personaje">
          ¡Tu compañero ha evolucionado!
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRoute, useRouter } from "vue-router";

const route = useRoute();
const router = useRouter();

const puntos = computed(() => Number(route.query.puntos || 0));
const nivel = computed(() => Number(route.query.nivel || 1));
const emoji = computed(() => route.query.emoji || "🦊");

const imagenNoDisponible = ref(false);

// Imagen del zorro evolucionado según el nivel.
const imagenPersonaje = computed(() => {
  return `/imagenes/nivel${nivel.value}/zorro.png`;
});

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
  padding: 45px;
  overflow: hidden;

  /* Imagen de fondo de toda la pantalla */
  background-image: url("/imagenes/nivel1/resultado.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;

  color: #68472f;
  font-family: inherit;
}

/* Capa transparente sobre el fondo */
.capa-fondo {
  position: absolute;
  inset: 0;

}

/* Contenedor de las dos columnas */
.contenido {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1250px;
  min-height: 650px;

  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  gap: 35px;

  padding: 45px;
  background: rgba(255, 252, 245, 0.78);
  border: 3px solid #c9a77d;
  border-radius: 30px;
  box-shadow: 0 10px 35px rgba(104, 71, 47, 0.18);
}

/* COLUMNA IZQUIERDA */
.mensaje {
  text-align: left;
}

.etiqueta {
  color: #a87945;
  font-weight: bold;
  letter-spacing: 3px;
  font-size: 14px;
}

h1 {
  margin: 15px 0;
  color: #80552f;
  font-size: clamp(32px, 4vw, 48px);
}

.subtitulo {
  font-size: 18px;
  color: #896d52;
}

.historia {
  margin-top: 30px;
  line-height: 1.8;
  font-size: 16px;
  color: #70543b;
}

.historia h2 {
  color: #95683e;
  font-size: 23px;
  margin-bottom: 15px;
}

.frase-final {
  font-weight: bold;
  color: #a87945;
}

/* PUNTUACIÓN */
.puntuacion {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 25px 0;
  padding: 15px 25px;
  width: fit-content;
  min-width: 190px;

  background: #f2e3cc;
  border: 2px solid #c9a77d;
  border-radius: 20px;
}

.texto-puntos {
  font-size: 15px;
}

.puntuacion strong {
  margin: 5px 0;
  font-size: 42px;
  color: #93613a;
}

.unidad {
  font-size: 15px;
}

/* BOTÓN */
.boton-jugar {
  padding: 16px 30px;
  border: none;
  border-radius: 30px;
  background: #98704b;
  color: white;
  font-size: 17px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.boton-jugar:hover {
  background: #765235;
  transform: scale(1.05);
}

/* COLUMNA DERECHA: PERSONAJE */
.zona-personaje {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 25px;
}

.personaje {
  width: 100%;
  max-width: 480px;
  height: 500px;
  object-fit: contain;
  filter: drop-shadow(0 12px 12px rgba(80, 52, 30, 0.18));
}

.emoji-personaje {
  font-size: 220px;
}

.texto-personaje {
  padding: 15px 25px;
  border-radius: 25px;
  background: #f2e3cc;
  border: 2px solid #c9a77d;
  color: #80552f;
  font-size: 19px;
  font-weight: bold;
  text-align: center;
}

/* ADAPTACIÓN A MÓVILES */
@media (max-width: 800px) {
  .resultado {
    padding: 20px;
  }

  .contenido {
    grid-template-columns: 1fr;
    gap: 20px;
    padding: 30px 22px;
  }

  .mensaje {
    text-align: center;
  }

  .puntuacion {
    margin: 25px auto;
  }

  .personaje {
    max-width: 300px;
    height: 320px;
  }

  .emoji-personaje {
    font-size: 150px;
  }
}
</style>
