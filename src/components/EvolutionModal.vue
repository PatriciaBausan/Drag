<!-- Componente final de evolución -->

<template>
  <Transition name="modal">
    <div
      v-if="mostrar"
      class="fondo-modal"
      @click.self="cerrar"
    >
      <div class="ventana-evolucion">

        <button
          class="boton-cerrar"
          @click="cerrar"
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
          :src="imagen"
          alt="Proceso de evolución del zorro hasta conseguir el tesoro"
          class="imagen-evolucion"
        />

      </div>
    </div>
  </Transition>
</template>

<script setup>
defineProps({
  mostrar: {
    type: Boolean,
    default: false
  },
  imagen: {
    type: String,
    required: true
  }
});

const emit = defineEmits(["cerrar"]);

function cerrar() {
  emit("cerrar");
}
</script>

<style scoped>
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

@media (max-width: 800px) {
  .ventana-evolucion {
    padding: 45px 15px 25px;
  }

  .fondo-modal {
    padding: 12px;
  }
}
</style>
