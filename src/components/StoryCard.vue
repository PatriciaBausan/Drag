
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
let temporizadorCierre = null;

// Limpiar los temporizadores
function limpiarTemporizadores() {
  clearInterval(intervalo);
  clearTimeout(temporizadorCierre);

  intervalo = null;
  temporizadorCierre = null;
}

// Mostrar el diálogo al pulsar el personaje
function hablar() {
  limpiarTemporizadores();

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

      // Ocultar el mensaje después de 2,5 segundos
      temporizadorCierre = setTimeout(() => {
        mostrarDialogo.value = false;
        textoVisible.value = "";
        temporizadorCierre = null;
      }, 2500);
    }
  }, 45);
}

// Reiniciar el diálogo cuando cambia la actividad
watch(() => props.dialogo, () => {
  limpiarTemporizadores();
  mostrarDialogo.value = false;
  textoVisible.value = "";
});

// Limpiar al salir del componente
onUnmounted(() => {
  limpiarTemporizadores();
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
    <h2>Nuestra aventura</h2>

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
  width: 100%;
  height: 95%;
  pointer-events: none;
}

/* ZORRITO */
.personaje {
  position: absolute;
  z-index: 5;
  inset: 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  cursor: pointer;
  pointer-events: auto;
}

.personaje img {
  width: 100%;
  height: 90%;
  object-fit: contain;
  object-position: center bottom;
  transition: transform 0.3s ease;
}

.personaje:hover img {
  transform: scale(1.05);
}

/* INDICACIÓN PARA PULSAR */
.indicacion {
  position: absolute;
  z-index: 6;
  bottom: 8px;
  left: 50%;
  transform: translateX(-50%);
  padding: 7px 12px;
  border-radius: 15px;
  background: #fff8df;
  border: 2px solid #d69a43;
  color: #166534;
  font-size: 13px;
  font-weight: bold;
  white-space: nowrap;
  box-shadow: 0 3px 8px #00000030;
}

/* NUBE DE DIÁLOGO */
.nube-dialogo {
  position: absolute;
  z-index: 8;
  top: 8%;
  right: 3%;
  width: 65%;
  max-width: 290px;
  height: auto;
  padding: 12px 16px;
  box-sizing: border-box;
  background: #fff8df;
  border: 3px solid #d69a43;
  border-radius: 22px;
  box-shadow: 0 5px 15px #00000030;
  animation: aparecer 0.3s ease;
  pointer-events: none;
}

.nube-dialogo::before {
  content: "";
  position: absolute;
  left: 25px;
  bottom: -12px;
  width: 20px;
  height: 20px;
  background: #fff8df;
  border-right: 3px solid #d69a43;
  border-bottom: 3px solid #d69a43;
  transform: rotate(45deg);
}

.nube-dialogo h2 {
  margin: 0 0 5px;
  color: #166534;
  font-size: 19px;
  text-align: center;
}

.nube-dialogo p {
  margin: 0;
  color: #593416;
  font-size: 16px;
  line-height: 1.25;
  overflow-wrap: break-word;
  text-align: center;
}

/* CURSOR DEL TEXTO */
.cursor {
  animation: parpadear 0.7s infinite;
}

/* HISTORIA */
.historia {
  width: 100%;
  min-height: 180%;
  margin: 0;
  padding: 90px 35px;
  box-sizing: border-box;
  background: transparent;
  border: none;
  border-radius: 0;
  box-shadow: none;
  text-align: center;
}

.historia h2 {
  margin: 0 0 15px;
  color: #245c20;
  text-align: center;
}

.texto-historia {
  margin: 0 0 20px;
  color: #593416;
  line-height: 1.6;
  text-align: center;
}

.preguntas {
  width: 100%;
  text-align: center;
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

/* TABLET */
@media (max-width: 900px) {
  .nube-dialogo {
    top: 6%;
    right: 3%;
    width: 65%;
    max-width: 270px;
    padding: 11px 14px;
  }

  .nube-dialogo h2 {
    font-size: 18px;
  }

  .nube-dialogo p {
    font-size: 15px;
  }

  .historia {
    padding: 22px 28px;
  }
}

/* MÓVIL */
@media (max-width: 600px) {
  .nube-dialogo {
    top: 5%;
    right: 3%;
    width: 72%;
    max-width: 240px;
    padding: 10px 12px;
  }

  .nube-dialogo h2 {
    font-size: 16px;
  }

  .nube-dialogo p {
    font-size: 14px;
    line-height: 1.25;
  }

  .indicacion {
    font-size: 10px;
    padding: 5px 8px;
  }

  .historia {
    padding: 20px;
  }
}
</style>
