<!-- Componente donde se va a mostrar si la respuesta es correcta o incorrecta -->

<template>
  <div
    v-if="mostrar && mensaje"
    class="superposicion-feedback"
    @click.self="cerrar"
  >
    <section
      class="feedback"
      :class="{ exito: superada, error: !superada }"
    >

      <button
        class="cerrar"
        @click="cerrar"
        aria-label="Cerrar mensaje"
      >
        ×
      </button>

      <template v-if="superada">
        <h2>¡Muy bien! ¡Actividad superada! </h2>

        <p>{{ mensaje }}</p>

        <button
          class="boton-continuar"
          @click="emit('continuar')"
        >
          {{ textoBoton }}
        </button>
      </template> 
      <template v-else>
        <h2>¡Tú puedes pequeño explorador! </h2>

        <p>{{ mensaje }}</p>

        <button
          class="boton-continuar"
          @click="cerrar"
        >
          Volver a intentarlo
        </button>
      </template>

    </section>
  </div>
</template>

<script setup>
defineProps({
  mensaje: {
    type: String,
    default: ""
  },

  superada: {
    type: Boolean,
    default: false
  },

  mostrar: {
    type: Boolean,
    default: false
  },

  textoBoton: {
    type: String,
    default: "Siguiente actividad →"
  }
});

const emit = defineEmits(["continuar", "cerrar"]);

function cerrar() {
  emit("cerrar");
}
</script>

<style scoped>
/* FONDO OSCURO */
.superposicion-feedback {
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 20px;

  background: rgba(35, 23, 10, 0.60);
}

/* VENTANA PRINCIPAL */
.feedback {
  position: relative;

  width: 90%;
  max-width: 650px;
  min-height: 280px;

  padding: 65px 45px 45px;
  box-sizing: border-box;

  border: 6px solid #a65d25;
  border-radius: 35px;

  background: linear-gradient(
    #fff5d9,
    #f3d9a5
  );

  color: #75421f;
  text-align: center;

  box-shadow:
    0 12px 30px rgba(0, 0, 0, 0.35),
    inset 0 0 15px rgba(166, 93, 37, 0.15);

  animation: aparecer 0.35s ease;
}

/* BOTÓN X */
.cerrar {
  position: absolute;
  top: 12px;
  right: 18px;

  width: 42px;
  height: 42px;

  display: flex;
  justify-content: center;
  align-items: center;

  border: none;
  border-radius: 50%;

  background: #98704b;
  color: white;

  font-size: 30px;
  line-height: 1;

  cursor: pointer;
  transition: 0.3s;
}

.cerrar:hover {
  background: #765235;
  transform: rotate(90deg);
}

/* TÍTULO */
.feedback h2 {
  margin: 0 0 25px;

  color: #75421f;
  font-size: clamp(25px, 4vw, 34px);
}

/* MENSAJE */
.feedback p {
  margin: 0 0 25px;

  font-size: clamp(18px, 2.5vw, 22px);
  line-height: 1.6;
}

.feedback  {
  margin-top: -10px;
  font-size: 17px;
}

/* BOTÓN CONTINUAR */
.boton-continuar {
  padding: 16px 30px;

  border: 3px solid #75421f;
  border-radius: 18px;

  background: linear-gradient(
    #bd8958,
    #75421f
  );

  color: white;
  font-size: 19px;
  font-weight: bold;

  cursor: pointer;
  transition: transform 0.2s;
}

.boton-continuar:hover {
  transform: scale(1.06);
}

/* ANIMACIÓN DE APARICIÓN DE LA VENTANA */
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

/* MÓVILES */
@media (max-width: 480px) {
  .feedback {
    width: 95%;
    min-height: 240px;

    padding: 60px 20px 30px;

    border-width: 4px;
    border-radius: 25px;
  }

  .cerrar {
    width: 38px;
    height: 38px;
    font-size: 27px;
  }

  .feedback h2 {
    font-size: 23px;
  }

  .feedback p {
    font-size: 17px;
  }

  .boton-continuar {
    padding: 13px 20px;
    font-size: 16px;
  }
}
</style>
