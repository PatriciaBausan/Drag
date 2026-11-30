
<script setup>
import { ref, watch, onUnmounted } from "vue";

const props = defineProps({
  personaje: { type: String, required: true },
  nombrePersonaje: { type: String, required: true },
  dialogo: { type: String, required: true },
  historia: { type: String, required: true },
  modo: {
    type: String,
    default: "completo"
  }
});

const textoVisible = ref("");
const mostrarDialogo = ref(false);

let intervalo = null;

// Mostrar el diálogo al pulsar el personaje
function hablar() {
  clearInterval(intervalo);

  mostrarDialogo.value = true;
  textoVisible.value = "";

  let posicion = 0;

  intervalo = setInterval(() => {
    if (posicion < props.dialogo.length) {
      textoVisible.value += props.dialogo[posicion];
      posicion++;
    } else {
      clearInterval(intervalo);
      intervalo = null;
    }
  }, 45);
}

// Reiniciar el diálogo si cambia la actividad
watch(() => props.dialogo, () => {
  clearInterval(intervalo);
  intervalo = null;
  mostrarDialogo.value = false;
  textoVisible.value = "";
});

// Limpiar el intervalo
onUnmounted(() => {
  clearInterval(intervalo);
});
</script>

<template>
  <!-- PERSONAJE -->
  <section
    v-if="modo === 'personaje' || modo === 'completo'"
    class="zona-personaje"
  >
    <div
      class="personaje"
      @click="hablar"
      title="¡Pulsa para escucharme!"
    >
      <img
        src="/imagenes/personajes/zorro.png"
        alt="Zorrito de Numilandia"
      />

      <span class="indicacion">
        ¡Pulsa sobre mí!
      </span>
    </div>

    <!-- NUBE DE DIÁLOGO -->
    <div
      v-if="mostrarDialogo"
      class="nube-dialogo"
    >
      <h2>{{ nombrePersonaje }}</h2>

      <p>
        {{ textoVisible }}<span class="cursor">|</span>
      </p>
    </div>
  </section>

  <!-- HISTORIA -->
  <section
    v-if="modo === 'historia' || modo === 'completo'"
    class="historia"
  >
    <h2>📖 Nuestra aventura</h2>

    <p class="texto-historia">
      {{ historia }}
    </p>

    <div class="preguntas">
      <slot />
    </div>
  </section>
</template>

<style scoped>
/* ZONA DEL PERSONAJE */
.zona-personaje {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

/* PERSONAJE GRANDE */
.personaje {
  position: absolute;
  z-index: 5;
  width: 420px;
  height: 470px;
  right:-200px;
  bottom: -150px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: auto;
}

.personaje img {
  object-fit: contain;
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.personaje:hover img {
  transform: scale(1.08);
}

/* INDICACIÓN */
.indicacion {
  position: absolute;
  bottom: 0;
  padding: 7px 12px;
  border-radius: 15px;
  background: white;
  color: #166534;
  font-size: 13px;
  font-weight: bold;
  box-shadow: 0 3px 8px #00000020;
}

/* NUBE DE DIÁLOGO */
.nube-dialogo {
  position: absolute;
  z-index: 6;
  right: -180px;
  bottom: 100px;
  width: min(230px, 45%);
  padding: 12px;
  background: white;
  border: 2px solid #bbf7d0;
  border-radius: 25px;
  box-shadow: 0 5px 15px #00000020;
  animation: aparecer 0.3s ease;
  pointer-events: auto;
  box-sizing: border-box;
}

.nube-dialogo::before {
  content: "";
  position: absolute;
  left: -12px;
  bottom: 25px;
  width: 20px;
  height: 20px;
  background: white;
  border-left: 2px solid #bbf7d0;
  border-bottom: 2px solid #bbf7d0;
  transform: rotate(45deg);
}

.nube-dialogo h2 {
  margin: 0 0 6px;
  color: #166534;
  font-size: 15px;
}

.nube-dialogo p {
  margin: 0;
  color: #334155;
  font-size: 13px;
  line-height: 1.4;
}
/* CURSOR */
.cursor {
  animation: parpadear 0.7s infinite;
}

/* HISTORIA */
.historia {
  width: 100%;
  margin: 0;
  padding: 25px;
  border-radius: 20px;
  background: white;
  box-shadow: 0 4px 12px #00000010;
  text-align: left;
}

.historia h2 {
  margin: 0 0 15px;
  color: #166534;
  text-align: left;
}

.texto-historia {
  margin: 0 0 20px;
  color: #475569;
  line-height: 1.6;
  text-align: left;
}

.preguntas {
  width: 100%;
  text-align: left;
}

.preguntas :deep(*) {
  text-align: left;
}

/* ANIMACIONES */
@keyframes parpadear {
  50% {
    opacity: 0;
  }
}

@keyframes aparecer {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.9);
  }

  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* RESPONSIVE */
@media (max-width: 800px) {
  .personaje {
    width: 220px;
    height: 250px;
    left: -20px;
  }

  .nube-dialogo {
    left: 160px;
    bottom: 160px;
    width: min(280px, 60%);
  }
}

@media (max-width: 600px) {
  .personaje {
    width: 160px;
    height: 190px;
    left: -10px;
  }

  .indicacion {
    font-size: 10px;
  }

  .nube-dialogo {
    left: 115px;
    bottom: 130px;
    width: calc(100% - 120px);
    padding: 12px;
    border-radius: 22px;
  }

  .nube-dialogo h2 {
    font-size: 15px;
  }

  .nube-dialogo p {
    font-size: 13px;
  }

  .historia {
    padding: 18px;
  }
}
</style>
