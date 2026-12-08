<!-- Página donde se va a mostrar si la respuesta es correcta o incorrecta -->

<template>
  <div v-if="mostrar && mensaje" class="superposicion-feedback">
    <section
      class="feedback"
      :class="{ exito: superada, error: !superada }"
    >
      <template v-if="superada">
        <h2>¡Muy bien! ¡Actividad superada!</h2>
        <p>{{ mensaje }}</p>

        <button @click="emit('continuar')">
          Siguiente actividad →
        </button>
      </template>

      <template v-else>
        <h2>¡Tú puedes!</h2>
        <p>{{ mensaje }}</p>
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
  }
});

const emit = defineEmits(["continuar"]);
</script>

<style scoped>
/* FONDO OSCURECIDO */
.superposicion-feedback {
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

/* MENSAJE CENTRADO */
.feedback {
  width: min(550px, 95%);
  padding: 35px 30px;
  box-sizing: border-box;

  border-radius: 22px;
  text-align: center;
  font-weight: bold;

  box-shadow: 0 8px 25px #42200660;
  animation: aparecer 0.4s ease;
}

/* MENSAJE DE ÉXITO */
.feedback.exito {
  background: linear-gradient(#fff5d9, #f3d9a5);
  border: 4px solid #a65d25;
  color: #593416;
}

/* MENSAJE DE ERROR */
.feedback.error {
  background: linear-gradient(#fff5d9, #f3d9a5);
  border: 4px solid #a65d25;
  color: #713f12;
}

.feedback h2 {
  margin: 0 0 15px;
  color: #75421f;
  font-size: clamp(23px, 4vw, 30px);
}

.feedback p {
  margin: 0;
  line-height: 1.5;
  font-size: 19px;
}

/* BOTÓN MARRÓN */
.feedback button {
  margin-top: 25px;
  padding: 14px 28px;

  border: 3px solid #75421f;
  border-radius: 16px;

  background: linear-gradient(#bd8958, #75421f);
  color: #fff8df;

  font-size: 17px;
  font-weight: bold;

  cursor: pointer;
  box-shadow: 0 5px 0 #593416;
  transition: 0.2s;
}

.feedback button:hover {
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

/* MÓVIL */
@media (max-width: 550px) {
  .feedback {
    padding: 28px 20px;
  }

  .feedback h2 {
    font-size: 23px;
  }

  .feedback p {
    font-size: 16px;
  }

  .feedback button {
    padding: 12px 22px;
    font-size: 16px;
  }
}
</style>
